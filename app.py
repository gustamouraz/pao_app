import argparse
import base64
import hashlib
import hmac
import json
import os
import secrets
import re
import time
import urllib.request
from urllib.parse import unquote
from collections import Counter
from http.cookies import SimpleCookie
from datetime import date, datetime, timedelta
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parent
PUBLIC = ROOT / "public"
DATA_DIR = Path(os.getenv("APP_DATA_DIR", str(ROOT / "data"))).resolve()
IMAGES_DIR = Path(os.getenv("APP_IMAGES_DIR", str(ROOT.parent / "Aluno_Images"))).resolve()
LOG_FILE = DATA_DIR / "notification-log.json"
HOLIDAYS_FILE = DATA_DIR / "holidays.json"
VACATIONS_FILE = DATA_DIR / "vacations.json"
DELIVERY_RECORDS_FILE = DATA_DIR / "delivery-records.json"
STUDENTS_FILE = DATA_DIR / "students.json"
USERS_FILE = DATA_DIR / "users.json"
AUTH_SECRET_FILE = DATA_DIR / "auth-secret.txt"

CONFIG = {
    "PORT": os.getenv("PORT", "3333"),
    "HOST": os.getenv("HOST", "127.0.0.1"),
    "XLSX_PATH": os.getenv("XLSX_PATH", "../Aluno.xlsx"),
    "EVOLUTION_BASE_URL": os.getenv("EVOLUTION_BASE_URL", "http://localhost:8080").rstrip("/"),
    "EVOLUTION_API_KEY": os.getenv("EVOLUTION_API_KEY", ""),
    "EVOLUTION_INSTANCE": os.getenv("EVOLUTION_INSTANCE", ""),
    "PAO_DE_QUEIJO_FRIDAY_STUDENT_ID": os.getenv("PAO_DE_QUEIJO_FRIDAY_STUDENT_ID", "66430"),
    "SESSION_DAYS": int(os.getenv("SESSION_DAYS", "7")),
    "BOOTSTRAP_ADMIN_USERNAME": os.getenv("BOOTSTRAP_ADMIN_USERNAME", "").strip(),
    "BOOTSTRAP_ADMIN_PASSWORD": os.getenv("BOOTSTRAP_ADMIN_PASSWORD", "").strip(),
    "BOOTSTRAP_ADMIN_NAME": os.getenv("BOOTSTRAP_ADMIN_NAME", "Administrador").strip(),
}


def ensure_storage_dirs():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)


def read_json_file(path, default):
    try:
        payload = json.loads(Path(path).read_text(encoding="utf-8"))
    except FileNotFoundError:
        return default
    except json.JSONDecodeError:
        return default
    return payload if payload is not None else default


def write_json_file(path, payload):
    ensure_storage_dirs()
    path = Path(path)
    temp_path = path.with_name(f"{path.name}.tmp")
    temp_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    temp_path.replace(path)


def load_auth_secret():
    ensure_storage_dirs()
    if AUTH_SECRET_FILE.exists():
        secret = AUTH_SECRET_FILE.read_text(encoding="utf-8").strip()
        if secret:
            return secret
    secret = secrets.token_hex(32)
    AUTH_SECRET_FILE.write_text(secret, encoding="utf-8")
    return secret


def normalize_role(value):
    role = normalize_text(value)
    if role in {"admin", "administrator", "administrador"}:
        return "admin"
    if role in {"editor", "alterador", "write", "writable"}:
        return "editor"
    return "viewer"


def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", str(password).encode("utf-8"), salt.encode("utf-8"), 120_000)
    return salt, digest.hex()


def verify_password(password, salt, password_hash):
    _, candidate = hash_password(password, salt)
    return hmac.compare_digest(candidate, str(password_hash or ""))


def user_public_view(user):
    if not user:
        return None
    role = normalize_role(user.get("role"))
    return {
        "id": normalize_id(user.get("id")),
        "username": str(user.get("username") or "").strip(),
        "name": str(user.get("name") or "").strip(),
        "role": role,
        "canEdit": role in {"admin", "editor"},
        "canManageUsers": role == "admin",
        "createdAt": str(user.get("createdAt") or ""),
        "updatedAt": str(user.get("updatedAt") or ""),
    }


def normalize_user_payload(payload, existing=None):
    existing = existing or {}
    user_id = normalize_id(payload.get("id") or existing.get("id")) or secrets.token_hex(8)
    username = str(payload.get("username") or existing.get("username") or "").strip().lower()
    name = str(payload.get("name") or existing.get("name") or "").strip()
    role = normalize_role(payload.get("role") or existing.get("role"))
    password = str(payload.get("password") or "").strip()
    if not username:
        raise ValueError("usuario e obrigatorio")
    if not name:
        raise ValueError("nome e obrigatorio")
    normalized = {
        "id": user_id,
        "username": username,
        "name": name,
        "role": role,
        "createdAt": str(existing.get("createdAt") or datetime.now().isoformat(timespec="seconds")),
        "updatedAt": datetime.now().isoformat(timespec="seconds"),
    }
    if password:
        salt, password_hash = hash_password(password)
        normalized["passwordSalt"] = salt
        normalized["passwordHash"] = password_hash
    elif existing:
        normalized["passwordSalt"] = str(existing.get("passwordSalt") or "")
        normalized["passwordHash"] = str(existing.get("passwordHash") or "")
    else:
        raise ValueError("senha e obrigatoria")
    return normalized


def load_users():
    payload = read_json_file(USERS_FILE, [])
    if isinstance(payload, dict):
      payload = list(payload.values())
    if not isinstance(payload, list):
        payload = []
    users = []
    for item in payload:
        if not isinstance(item, dict):
            continue
        user_id = normalize_id(item.get("id"))
        username = str(item.get("username") or "").strip().lower()
        name = str(item.get("name") or "").strip()
        password_salt = str(item.get("passwordSalt") or "").strip()
        password_hash = str(item.get("passwordHash") or "").strip()
        if not user_id or not username or not name or not password_salt or not password_hash:
            continue
        users.append(
            {
                "id": user_id,
                "username": username,
                "name": name,
                "role": normalize_role(item.get("role")),
                "passwordSalt": password_salt,
                "passwordHash": password_hash,
                "createdAt": str(item.get("createdAt") or ""),
                "updatedAt": str(item.get("updatedAt") or ""),
            }
        )
    if not users and CONFIG["BOOTSTRAP_ADMIN_USERNAME"] and CONFIG["BOOTSTRAP_ADMIN_PASSWORD"]:
        users = [
            normalize_user_payload(
                {
                    "username": CONFIG["BOOTSTRAP_ADMIN_USERNAME"],
                    "name": CONFIG["BOOTSTRAP_ADMIN_NAME"],
                    "role": "admin",
                    "password": CONFIG["BOOTSTRAP_ADMIN_PASSWORD"],
                }
            )
        ]
        save_users(users)
    return users


def save_users(users):
    write_json_file(USERS_FILE, users)


def find_user_by_username(username):
    normalized = str(username or "").strip().lower()
    return next((user for user in load_users() if user["username"] == normalized), None)


def find_user_by_id(user_id):
    normalized = normalize_id(user_id)
    return next((user for user in load_users() if user["id"] == normalized), None)


def issue_session(user):
    expires = int(time.time()) + (CONFIG["SESSION_DAYS"] * 24 * 60 * 60)
    payload = f"{normalize_id(user.get('id'))}:{expires}"
    signature = hmac.new(load_auth_secret().encode("utf-8"), payload.encode("utf-8"), hashlib.sha256).hexdigest()
    raw = f"{payload}:{signature}".encode("utf-8")
    return base64.urlsafe_b64encode(raw).decode("utf-8").rstrip("=")


def parse_session(token):
    if not token:
        return None
    padding = "=" * (-len(token) % 4)
    try:
        raw = base64.urlsafe_b64decode(f"{token}{padding}".encode("utf-8")).decode("utf-8")
        user_id, expires_text, signature = raw.split(":", 2)
        payload = f"{user_id}:{expires_text}"
        expected = hmac.new(load_auth_secret().encode("utf-8"), payload.encode("utf-8"), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(signature, expected):
            return None
        if int(expires_text) < int(time.time()):
            return None
        return find_user_by_id(user_id)
    except Exception:
        return None


def parse_cookie(header_value):
    cookie = SimpleCookie()
    cookie.load(header_value or "")
    morsel = cookie.get("pao_auth")
    return morsel.value if morsel else ""


def auth_status_payload(user=None):
    if user:
        public = user_public_view(user)
        return {"authenticated": True, "bootstrapRequired": False, "user": public}
    users = load_users()
    return {"authenticated": False, "bootstrapRequired": not users, "user": None}


def normalize_id(value):
    if value is None:
        return ""
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    if isinstance(value, int):
        return str(value)
    return str(value).strip()


def normalize_text(value):
    import unicodedata

    text = str(value or "").strip().lower()
    return "".join(ch for ch in unicodedata.normalize("NFD", text) if not unicodedata.combining(ch))


def normalize_phone(value):
    digits = re.sub(r"\D", "", str(value or ""))
    if not digits or set(digits) == {"0"} or len(digits) < 10:
        return ""
    return digits if digits.startswith("55") else f"55{digits}"


def date_key(value):
    if isinstance(value, datetime):
        return value.date().isoformat()
    if isinstance(value, date):
        return value.isoformat()
    if isinstance(value, (int, float)):
        return (date(1899, 12, 30) + timedelta(days=int(value))).isoformat()
    text = str(value or "").strip()
    match = re.match(r"^(\d{4})[/-](\d{1,2})[/-](\d{1,2})", text)
    if match:
        return f"{match.group(1)}-{int(match.group(2)):02d}-{int(match.group(3)):02d}"
    match = re.match(r"^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})", text)
    if match:
        year = match.group(3)
        if len(year) == 2:
            year = f"20{year}"
        return f"{year}-{int(match.group(2)):02d}-{int(match.group(1)):02d}"
    return ""


def next_business_day(from_date=None):
    cursor = (from_date or date.today()) + timedelta(days=1)
    while cursor.weekday() > 4:
        cursor += timedelta(days=1)
    return cursor


def next_scheduled_date(data, from_date=None):
    current = (from_date or date.today()).isoformat()
    holiday_keys = set(load_holidays().keys())
    for item in data["classes"]:
        if item["date"] > current and item["date"] not in holiday_keys:
            return item["date"]
    return next_business_day(from_date).isoformat()


def load_holidays():
    payload = read_json_file(HOLIDAYS_FILE, {})
    if isinstance(payload, list):
        return {item["date"]: item.get("name", "") for item in payload if item.get("date")}
    return payload if isinstance(payload, dict) else {}


def save_holidays(holidays):
    write_json_file(HOLIDAYS_FILE, holidays)


def holidays_list():
    holidays = load_holidays()
    return [{"date": key, "name": value} for key, value in sorted(holidays.items())]


def load_vacations():
    payload = read_json_file(VACATIONS_FILE, [])
    if not isinstance(payload, list):
        return []
    vacations = []
    for item in payload:
        if not isinstance(item, dict):
            continue
        student_id = normalize_id(item.get("studentId"))
        start_date = date_key(item.get("startDate") or item.get("start") or item.get("date"))
        end_date = date_key(item.get("endDate") or item.get("end") or item.get("date"))
        if not student_id or not start_date or not end_date:
            continue
        vacations.append(
            {
                "id": normalize_id(item.get("id")) or f"{student_id}:{start_date}:{end_date}",
                "studentId": student_id,
                "startDate": min(start_date, end_date),
                "endDate": max(start_date, end_date),
                "notes": str(item.get("notes") or item.get("reason") or "").strip(),
            }
        )
    return vacations


def save_vacations(vacations):
    write_json_file(VACATIONS_FILE, vacations)


def vacations_list(data=None):
    students = (data or load_data()).get("studentById", {})
    items = []
    for item in load_vacations():
        student = students.get(item["studentId"])
        items.append({**item, "student": student})
    return sorted(items, key=lambda item: (item["startDate"], (item.get("student") or {}).get("name") or ""))


def student_on_vacation(student_id, key, vacations=None):
    student_id = normalize_id(student_id)
    if not student_id or not key:
        return False
    vacations = vacations if vacations is not None else load_vacations()
    for item in vacations:
        if normalize_id(item.get("studentId")) != student_id:
            continue
        if item.get("startDate") <= key <= item.get("endDate"):
            return True
    return False


def load_delivery_records():
    payload = read_json_file(DELIVERY_RECORDS_FILE, [])
    return payload if isinstance(payload, list) else []


def display_product_label(value):
    key = normalize_text(value)
    if key == "pao":
        return "Pão"
    if key == "pao de queijo":
        return "Pão de Queijo"
    return str(value or "").strip()


def build_product_catalog(data):
    counts = {}
    labels = {}

    def add_product(value):
        label = display_product_label(value)
        key = normalize_text(label)
        if not key:
            return
        counts[key] = counts.get(key, 0) + 1
        labels[key] = label

    for row in data["calls"]:
        add_product(row.get("product"))
    for row in load_delivery_records():
        add_product(row.get("product"))
    for fallback in ["Pão", "Pão de Queijo"]:
        add_product(fallback)

    ordered = sorted(labels.items(), key=lambda item: (-counts.get(item[0], 0), item[1].lower()))
    return [label for _, label in ordered]


def save_delivery_records(records):
    write_json_file(DELIVERY_RECORDS_FILE, records)


def load_student_overrides():
    payload = read_json_file(STUDENTS_FILE, {})
    if isinstance(payload, list):
        return {normalize_id(item.get("id")): item for item in payload if normalize_id(item.get("id"))}
    return payload if isinstance(payload, dict) else {}


def save_student_overrides(students):
    write_json_file(STUDENTS_FILE, students)


def normalize_student_payload(payload):
    student_id = normalize_id(payload.get("id")) or str(int(datetime.now().timestamp() * 1000))
    return {
        "id": student_id,
        "name": str(payload.get("name") or "").strip(),
        "order": int(payload.get("order") or 0),
        "active": bool(payload.get("active")),
        "phoneRaw": payload.get("phoneRaw") or payload.get("phone") or "",
        "phone": normalize_phone(payload.get("phone") or payload.get("phoneRaw")),
        "email": str(payload.get("email") or "").strip(),
        "photo": str(payload.get("photo") or "").strip(),
    }


def upsert_student(payload):
    student = normalize_student_payload(payload)
    if not student["name"]:
        raise ValueError("nome do colaborador e obrigatorio")
    overrides = load_student_overrides()
    overrides[student["id"]] = student
    save_student_overrides(overrides)
    return student


def save_student_photo(payload):
    student_id = normalize_id(payload.get("studentId")) or "novo"
    filename = re.sub(r"[^A-Za-z0-9_.-]", "", str(payload.get("filename") or "foto.png"))
    suffix = Path(filename).suffix.lower() or ".png"
    if suffix not in {".png", ".jpg", ".jpeg", ".webp"}:
        raise ValueError("formato de imagem nao suportado")

    data_url = str(payload.get("dataUrl") or "")
    match = re.match(r"^data:image/[a-zA-Z0-9.+-]+;base64,(.+)$", data_url)
    if not match:
        raise ValueError("imagem invalida")
    if len(match.group(1)) > 6_000_000:
        raise ValueError("imagem muito grande")

    image_dir = IMAGES_DIR
    image_dir.mkdir(parents=True, exist_ok=True)
    output_name = f"{student_id}.Foto.App{suffix}"
    output_path = image_dir / output_name
    try:
        output_bytes = base64.b64decode(match.group(1), validate=True)
    except Exception as exc:
        raise ValueError("imagem invalida") from exc
    output_path.write_bytes(output_bytes)
    return {"photo": f"Aluno_Images/{output_name}"}


def record_delivery(payload):
    key = date_key(payload.get("date"))
    student_id = normalize_id(payload.get("studentId"))
    product = display_product_label(payload.get("product") or "Pão")
    status = normalize_text(payload.get("status"))
    if status not in {"sim", "nao"}:
        raise ValueError("status deve ser Sim ou Não")
    if not key or not student_id:
        raise ValueError("date e studentId sao obrigatorios")

    records = load_delivery_records()
    existing = next(
        (
            item
            for item in records
            if item.get("date") == key
            and normalize_id(item.get("studentId")) == student_id
            and normalize_text(item.get("product")) == normalize_text(product)
        ),
        None,
    )
    item = {
        "id": f"{key}:{student_id}:{normalize_text(product)}",
        "date": key,
        "studentId": student_id,
        "product": product,
        "status": "Sim" if status == "sim" else "Não",
        "notes": str(payload.get("notes") or "").strip(),
        "createdAt": datetime.now().isoformat(timespec="seconds"),
    }
    if existing:
        existing.update(item)
        existing["updatedAt"] = datetime.now().isoformat(timespec="seconds")
    else:
        records.append(item)
    save_delivery_records(records)
    return item


def weekday_name(key):
    names = ["segunda-feira", "terca-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sabado", "domingo"]
    return names[date.fromisoformat(key).weekday()]


def sheet_rows(workbook, name):
    sheet = workbook[name]
    headers = [cell.value for cell in sheet[1]]
    rows = []
    for values in sheet.iter_rows(min_row=2, values_only=True):
        if any(value is not None for value in values):
            rows.append({headers[index]: values[index] for index in range(len(headers)) if headers[index]})
    return rows


def load_data():
    workbook_path = (ROOT / CONFIG["XLSX_PATH"]).resolve()
    workbook = load_workbook(workbook_path, data_only=True)

    students = []
    for row in sheet_rows(workbook, "Aluno"):
        student_id = normalize_id(row.get("IdAluno"))
        if not student_id:
            continue
        students.append(
            {
                "id": student_id,
                "name": str(row.get("Nome") or "").strip(),
                "order": int(row.get("Ordem") or 0),
                "active": row.get("Ativo?") is True or normalize_text(row.get("Ativo?")) in {"true", "sim"},
                "phoneRaw": row.get("Telefone"),
                "phone": normalize_phone(row.get("Telefone")),
                "email": str(row.get("E-mail") or "").strip(),
                "photo": str(row.get("Foto") or "").strip(),
            }
        )
    overrides = load_student_overrides()
    by_id = {student["id"]: student for student in students}
    for student_id, override in overrides.items():
        normalized = normalize_student_payload(override)
        if student_id in by_id:
            by_id[student_id].update(normalized)
        else:
            by_id[student_id] = normalized
    students = list(by_id.values())
    student_by_id = {student["id"]: student for student in students}

    classes = []
    for row in sheet_rows(workbook, "Aula"):
        class_id = normalize_id(row.get("IdAula"))
        class_date = date_key(row.get("TempoInicio"))
        if not class_id or not class_date:
            continue
        student_id = normalize_id(row.get("Aluno"))
        classes.append(
            {
                "id": class_id,
                "date": class_date,
                "endDate": date_key(row.get("TempoFim")),
                "studentId": student_id,
                "student": student_by_id.get(student_id),
                "details": str(row.get("Detalhes") or "").strip(),
                "triggerStatus": str(row.get("StatusChamada") or "").strip(),
            }
        )
    classes.sort(key=lambda item: item["date"])

    calls = []
    for row in sheet_rows(workbook, "Chamada"):
        call_id = normalize_id(row.get("IdChamada"))
        if not call_id:
            continue
        student_id = normalize_id(row.get("Aluno"))
        calls.append(
            {
                "id": call_id,
                "date": date_key(row.get("Data")),
                "classId": normalize_id(row.get("Aula")),
                "studentId": student_id,
                "student": student_by_id.get(student_id),
                "present": str(row.get("Presenca") or "").strip(),
                "product": str(row.get("Produto") or "").strip(),
                "productKey": normalize_text(row.get("Produto")),
            }
        )

    return {
        "students": students,
        "studentById": student_by_id,
        "classes": classes,
        "calls": calls,
        "vacations": load_vacations(),
    }


def responsibilities_for_date(data, key):
    if key in load_holidays():
        return []
    items = []
    has_scheduled_day = any(item["date"] == key for item in data["classes"])
    bread_class = adjusted_bread_class_for_date(data, key)
    if bread_class and is_regular_bread_student(bread_class.get("student")):
        student = bread_class["student"]
        items.append(
            {
                "key": f"pao:{key}:{bread_class['studentId']}",
                "date": key,
                "weekday": weekday_name(key),
      "product": "Pão",
                "type": "scale",
                "student": student,
                "classId": bread_class["id"],
                "message": build_message("pao", student, key),
            }
        )

    if has_scheduled_day and key >= date.today().isoformat() and date.fromisoformat(key).weekday() == 4:
        student = data["studentById"].get(CONFIG["PAO_DE_QUEIJO_FRIDAY_STUDENT_ID"])
        if student:
            items.append(
                {
                    "key": f"pao-de-queijo:{key}:{student['id']}",
                    "date": key,
                    "weekday": weekday_name(key),
        "product": "Pão de Queijo",
                    "type": "fixed-friday",
                    "student": student,
                    "classId": "",
                    "message": build_message("pao-de-queijo", student, key),
                }
            )
    return items


def is_regular_bread_student(student):
    return bool(student and student.get("active") and int(student.get("order") or 0) > 0)


def adjusted_bread_class_for_date(data, target_key):
    schedule = build_adjusted_bread_schedule(data)
    item = next((entry for entry in schedule if entry["date"] == target_key), None)
    if not item or not item.get("student"):
        return None
    adjusted = dict(item["class"])
    adjusted["studentId"] = item["student"]["id"]
    adjusted["student"] = item["student"]
    return adjusted


def build_adjusted_bread_schedule(data):
    holiday_keys = set(load_holidays().keys())
    vacations = load_vacations()
    schedule = [
        {"date": item["date"], "class": item, "student": item.get("student")}
        for item in data["classes"]
        if item["date"] not in holiday_keys and is_regular_bread_student(item.get("student"))
    ]
    records_by_date = {}
    for record in load_delivery_records():
        if normalize_text(record.get("product")) == "pao":
            records_by_date.setdefault(record.get("date"), []).append(record)

    for index, entry in enumerate(schedule):
        student = entry.get("student")
        if student and student_on_vacation(student.get("id"), entry["date"], vacations):
            push_student_to_end(schedule, index, student)
        student = entry.get("student")
        if not student:
            continue
        records = records_by_date.get(entry["date"], [])
        official_record = next(
            (
                record
                for record in records
                if normalize_id(record.get("studentId")) == student["id"]
            ),
            None,
        )
        if official_record and normalize_text(official_record.get("status")) == "nao":
            shift_student_forward(schedule, index + 1, student)

        for record in records:
            if normalize_text(record.get("status")) != "sim":
                continue
            substitute_id = normalize_id(record.get("studentId"))
            current_id = entry.get("student", {}).get("id") if entry.get("student") else ""
            if substitute_id and substitute_id != current_id:
                remove_next_student_turn(schedule, index + 1, substitute_id)

    return schedule


def shift_student_forward(schedule, start_index, student):
    carry = student
    for index in range(start_index, len(schedule)):
        schedule[index]["student"], carry = carry, schedule[index].get("student")


def push_student_to_end(schedule, index, student):
    if index >= len(schedule):
        return
    if index < len(schedule) - 1:
        replacement = schedule[index + 1].get("student")
        for shift_index in range(index + 1, len(schedule) - 1):
            schedule[shift_index]["student"] = schedule[shift_index + 1].get("student")
        schedule[-1]["student"] = student
        schedule[index]["student"] = replacement
    else:
        schedule[index]["student"] = None


def remove_next_student_turn(schedule, start_index, student_id):
    for index in range(start_index, len(schedule)):
        student = schedule[index].get("student")
        if student and student.get("id") == student_id:
            for shift_index in range(index, len(schedule) - 1):
                schedule[shift_index]["student"] = schedule[shift_index + 1].get("student")
            schedule[-1]["student"] = None
            return


def today_responsibilities(data):
    today = date.today().isoformat()
    records = load_delivery_records()
    record_by_key = {
        (item.get("date"), normalize_id(item.get("studentId")), normalize_text(item.get("product"))): item
        for item in records
    }
    items = []
    for item in responsibilities_for_date(data, today):
        student_id = item["student"]["id"] if item.get("student") else ""
        record = record_by_key.get((item["date"], student_id, normalize_text(item["product"])))
        items.append({**item, "record": record})
    existing_keys = {(item["date"], item.get("student", {}).get("id"), normalize_text(item["product"])) for item in items}
    for record in records:
        key = (record.get("date"), normalize_id(record.get("studentId")), normalize_text(record.get("product")))
        if record.get("date") == today and key not in existing_keys:
            student = data["studentById"].get(normalize_id(record.get("studentId")))
            items.append(
                {
                    "key": f"extra:{record.get('id')}",
                    "date": today,
                    "weekday": weekday_name(today),
                    "product": record.get("product"),
                    "type": "extra",
                    "student": student,
                    "classId": "",
                    "message": "",
                    "record": record,
                }
            )
    return items


def delivery_history(data):
    records = load_delivery_records()
    students = data["studentById"]
    app_records = []
    for record in records:
        student = students.get(normalize_id(record.get("studentId")))
        app_records.append({**record, "source": "app", "student": student})

    sheet_records = []
    for call in data["calls"]:
        sheet_records.append(
            {
                "id": call["id"],
                "date": call["date"],
                "studentId": call["studentId"],
                "student": call["student"],
                "product": call["product"],
                "status": call["present"],
                "notes": "",
                "source": "xlsx",
                "createdAt": "",
            }
        )
    return sorted(app_records + sheet_records, key=lambda item: (item.get("date") or "", item.get("createdAt") or ""), reverse=True)


def grouped_history(data):
    rows = delivery_history(data)
    groups = []
    for row in rows:
        group = next((item for item in groups if item["date"] == row["date"]), None)
        if not group:
            group = {"date": row["date"], "count": 0, "items": []}
            groups.append(group)
        group["items"].append(row)
        group["count"] += 1
    return groups


def calendar_month(data, year, month):
    start = date(year, month, 1)
    next_month = date(year + (month // 12), (month % 12) + 1, 1)
    end = next_month - timedelta(days=1)
    records = load_delivery_records()
    record_by_key = {
        (item.get("date"), normalize_id(item.get("studentId")), normalize_text(item.get("product"))): item for item in records
    }
    historical_by_date = {}
    for item in delivery_history(data):
        historical_by_date.setdefault(item.get("date"), []).append(item)
    days = []
    cursor = start
    holiday_keys = set(load_holidays().keys())
    today_key = date.today().isoformat()
    while cursor <= end:
        key = cursor.isoformat()
        if key < today_key:
            responsibilities = responsibilities_for_date(data, key)
            decorated = []
            seen = set()
            for item in responsibilities:
                student_id = item["student"]["id"] if item.get("student") else ""
                product_key = normalize_text(item.get("product"))
                seen.add((student_id, product_key))
                record = record_by_key.get((key, student_id, product_key))
                decorated.append({**item, "record": record})
            for item in historical_by_date.get(key, []):
                student_id = normalize_id(item.get("student", {}).get("id") if item.get("student") else item.get("studentId"))
                product_key = normalize_text(item.get("product"))
                if (student_id, product_key) in seen:
                    continue
                decorated.append(
                    {
                        "key": f"historico:{item.get('id')}",
                        "date": item.get("date"),
                        "weekday": weekday_name(key),
                        "product": item.get("product"),
                        "type": "history",
                        "student": item.get("student"),
                        "classId": "",
                        "message": "",
                        "record": item,
                    }
                )
        else:
            responsibilities = responsibilities_for_date(data, key)
            decorated = []
            for item in responsibilities:
                record = record_by_key.get((key, item["student"]["id"] if item.get("student") else "", normalize_text(item["product"])))
                decorated.append({**item, "record": record})
        days.append(
            {
                "date": key,
                "day": cursor.day,
                "weekday": weekday_name(key),
                "holiday": load_holidays().get(key, ""),
                "isWeekend": cursor.weekday() > 4,
                "responsibilities": [] if key in holiday_keys else decorated,
            }
        )
        cursor += timedelta(days=1)
    return {"year": year, "month": month, "days": days}


def build_message(kind, student, key):
    day, month, year = key[8:10], key[5:7], key[0:4]
    name = f", {student['name']}" if student and student.get("name") else ""
    if kind == "pao-de-queijo":
        return f"Oi{name}! Lembrete: sexta-feira util ({day}/{month}/{year}) e dia de levar o pao de queijo. Obrigado!"
    return f"Oi{name}! Lembrete: no proximo dia util ({day}/{month}/{year}) e sua vez de levar o pao. Obrigado!"


def agenda(data):
    today = date.today().isoformat()
    holiday_keys = set(load_holidays().keys())
    vacations = load_vacations()
    active_queue = sorted(
        data["students"],
        key=lambda item: (
            not item.get("active"),
            int(item.get("order") or 0) <= 0,
            int(item.get("order") or 0) or 9999,
            item.get("name") or "",
        ),
    )
    active_queue = [{**item, "vacation": student_on_vacation(item.get("id"), today, vacations)} for item in active_queue]
    upcoming = []
    future_dates = []
    for item in data["classes"]:
        if item["date"] > today and item["date"] not in holiday_keys:
            future_dates.append(item["date"])
    for key in sorted(set(future_dates))[:15]:
        for responsibility in responsibilities_for_date(data, key):
            student = responsibility.get("student")
            upcoming.append(
                {
                    "id": responsibility.get("classId") or responsibility["key"],
                    "date": key,
                    "weekday": weekday_name(key),
                    "studentId": student.get("id") if student else "",
                    "student": student,
                    "product": responsibility.get("product"),
                    "type": responsibility.get("type"),
                    "breadCalls": [responsibility.get("record")] if responsibility.get("record") else [],
                }
            )
    return {
        "today": today,
        "nextDate": next_scheduled_date(data),
        "activeQueue": active_queue,
        "upcoming": upcoming,
        "holidays": holidays_list(),
        "vacations": vacations_list(data),
        "products": build_product_catalog(data),
    }


def check_data():
    data = load_data()
    class_ids = Counter(item["id"] for item in data["classes"])
    duplicated = [item for item in data["classes"] if class_ids[item["id"]] > 1]
    print("Resumo")
    print(json.dumps({
        "colaboradores": len(data["students"]),
        "ativosNaEscala": len([s for s in data["students"] if s["active"] and s["order"] > 0]),
        "aulas": len(data["classes"]),
        "chamadas": len(data["calls"]),
        "chavesAulaDuplicadas": len({item["id"] for item in duplicated}),
    }, indent=2, ensure_ascii=False))
    print("Proximas responsabilidades")
    for item in responsibilities_for_date(data, next_scheduled_date(data)):
        print(f"{item['date']} | {item['product']} | {item['student']['name'] if item['student'] else 'sem aluno'} | {item['student']['phone'] if item['student'] else ''}")
    if duplicated:
        print("Aulas com IdAula duplicado")
        for item in duplicated:
            print(f"{item['id']} | {item['date']} | {item['student']['name'] if item['student'] else item['studentId']}")


def read_log():
    payload = read_json_file(LOG_FILE, {})
    return payload if isinstance(payload, dict) else {}


def write_log(log):
    write_json_file(LOG_FILE, log)


def send_evolution(number, text):
    if not CONFIG["EVOLUTION_API_KEY"]:
        raise RuntimeError("Configure EVOLUTION_API_KEY no ambiente antes de enviar mensagens.")
    url = f"{CONFIG['EVOLUTION_BASE_URL']}/message/sendText/{CONFIG['EVOLUTION_INSTANCE']}"
    request = urllib.request.Request(
        url,
        data=json.dumps({"number": number, "text": text, "delay": 1200, "linkPreview": False}).encode("utf-8"),
        headers={"Content-Type": "application/json", "apikey": CONFIG["EVOLUTION_API_KEY"]},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        if response.status < 200 or response.status >= 300:
            raise RuntimeError(f"Evolution API HTTP {response.status}")


def notify_next(dry_run=False):
    data = load_data()
    items = responsibilities_for_date(data, next_scheduled_date(data))
    log = read_log()
    results = []
    for item in items:
        phone = (item["student"] or {}).get("phone", "")
        if not phone:
            results.append({"status": "skipped", "reason": "telefone vazio ou invalido", **item})
        elif log.get(item["key"]):
            results.append({"status": "skipped", "reason": "ja enviado anteriormente", **item})
        elif dry_run:
            results.append({"status": "dry-run", "number": phone, **item})
        else:
            send_evolution(phone, item["message"])
            log[item["key"]] = datetime.now().isoformat()
            results.append({"status": "sent", "number": phone, **item})
    if not dry_run:
        write_log(log)
    return results


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".html": "text/html; charset=utf-8",
        ".tsx": "text/plain; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".json": "application/json; charset=utf-8",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC), **kwargs)

    def current_user(self):
        token = parse_cookie(self.headers.get("Cookie", ""))
        return parse_session(token)

    def require_auth(self):
        user = self.current_user()
        if not user:
            self.json({"error": "nao autenticado"}, status=401)
            return None
        return user

    def require_edit(self):
        user = self.require_auth()
        if not user:
            return None
        if normalize_role(user.get("role")) not in {"admin", "editor"}:
            self.json({"error": "sem permissao para alterar"}, status=403)
            return None
        return user

    def require_admin(self):
        user = self.require_auth()
        if not user:
            return None
        if normalize_role(user.get("role")) != "admin":
            self.json({"error": "somente administradores"}, status=403)
            return None
        return user

    def read_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        if not length:
            return {}
        try:
            return json.loads(self.rfile.read(length).decode("utf-8") or "{}")
        except json.JSONDecodeError:
            return {}

    def do_GET(self):
        try:
            if self.path == "/api/auth/status":
                return self.json(auth_status_payload(self.current_user()))
            if self.path == "/api/health":
                if not self.require_auth():
                    return
                data = load_data()
                return self.json({"ok": True, "source": "xlsx", "students": len(data["students"]), "classes": len(data["classes"])})
            if self.path == "/api/agenda":
                if not self.require_auth():
                    return
                return self.json(agenda(load_data()))
            if self.path == "/api/holidays":
                if not self.require_auth():
                    return
                return self.json(holidays_list())
            if self.path == "/api/vacations":
                if not self.require_auth():
                    return
                data = load_data()
                return self.json(vacations_list(data))
            if self.path == "/api/students":
                if not self.require_auth():
                    return
                data = load_data()
                return self.json(sorted(data["students"], key=lambda item: (not item.get("active"), item.get("order") or 9999, item.get("name") or "")))
            if self.path == "/api/today":
                if not self.require_auth():
                    return
                data = load_data()
                return self.json(today_responsibilities(data))
            if self.path == "/api/history":
                if not self.require_auth():
                    return
                return self.json(grouped_history(load_data()))
            if self.path.startswith("/api/calendar"):
                if not self.require_auth():
                    return
                query = {}
                if "?" in self.path:
                    path_part, query_part = self.path.split("?", 1)
                    self.path = path_part
                    for pair in query_part.split("&"):
                        if "=" in pair:
                            key, value = pair.split("=", 1)
                            query[key] = value
                today = date.today()
                year = int(query.get("year", today.year))
                month = int(query.get("month", today.month))
                return self.json(calendar_month(load_data(), year, month))
            if self.path == "/api/responsibilities/next":
                if not self.require_auth():
                    return
                data = load_data()
                return self.json(responsibilities_for_date(data, next_scheduled_date(data)))
            if self.path.startswith("/api/responsibilities/"):
                if not self.require_auth():
                    return
                return self.json(responsibilities_for_date(load_data(), self.path.rsplit("/", 1)[-1]))
            if self.path == "/api/users":
                if not self.require_admin():
                    return
                users = [user_public_view(user) for user in load_users()]
                return self.json(users)
            if self.path == "/pao.png":
                return self.send_static_asset((ROOT.parent / "pao.png").resolve(), "image/png")
            if self.path == "/loading.gif":
                return self.send_static_asset((ROOT.parent / "1e823f1f94e2a097911e2d0c31613c56.gif").resolve(), "image/gif")
            if self.path.startswith("/Aluno_Images/"):
                return self.send_local_file((IMAGES_DIR / unquote(self.path.split("/Aluno_Images/", 1)[-1])).resolve())
            return super().do_GET()
        except Exception as error:
            return self.json({"error": str(error)}, status=500)

    def do_POST(self):
        try:
            if self.path == "/api/login":
                payload = self.read_body()
                username = str(payload.get("username") or "").strip().lower()
                password = str(payload.get("password") or "").strip()
                user = find_user_by_username(username)
                if not user or not verify_password(password, user.get("passwordSalt"), user.get("passwordHash")):
                    return self.json({"error": "usuario ou senha invalidos"}, status=401)
                token = issue_session(user)
                return self.json(
                    {"ok": True, "user": user_public_view(user)},
                    headers={"Set-Cookie": f"pao_auth={token}; HttpOnly; SameSite=Lax; Path=/; Max-Age={CONFIG['SESSION_DAYS'] * 24 * 60 * 60}"},
                )
            if self.path == "/api/logout":
                return self.json({"ok": True}, headers={"Set-Cookie": "pao_auth=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"})
            if self.path == "/api/bootstrap-admin":
                payload = self.read_body()
                if load_users():
                    return self.json({"error": "usuarios ja foram cadastrados"}, status=400)
                user = normalize_user_payload({**payload, "role": "admin"})
                save_users([user])
                token = issue_session(user)
                return self.json(
                    {"ok": True, "user": user_public_view(user)},
                    headers={"Set-Cookie": f"pao_auth={token}; HttpOnly; SameSite=Lax; Path=/; Max-Age={CONFIG['SESSION_DAYS'] * 24 * 60 * 60}"},
                )
            if self.path == "/api/users":
                if not self.require_admin():
                    return
                payload = self.read_body()
                users = load_users()
                user_id = normalize_id(payload.get("id"))
                existing = next((item for item in users if item["id"] == user_id), None)
                normalized = normalize_user_payload(payload, existing=existing)
                if existing:
                    existing.update(normalized)
                else:
                    if any(item["username"] == normalized["username"] for item in users):
                        return self.json({"error": "usuario ja existe"}, status=400)
                    users.append(normalized)
                save_users(users)
                return self.json([user_public_view(item) for item in users])
            if self.path == "/api/students":
                if not self.require_edit():
                    return
                payload = self.read_body()
                return self.json(upsert_student(payload))
            if self.path == "/api/student-photo":
                if not self.require_edit():
                    return
                payload = self.read_body()
                return self.json(save_student_photo(payload))
            if self.path == "/api/deliveries":
                if not self.require_edit():
                    return
                payload = self.read_body()
                return self.json(record_delivery(payload))
            if self.path == "/api/holidays":
                if not self.require_edit():
                    return
                payload = self.read_body()
                key = date_key(payload.get("date"))
                if not key:
                    return self.json({"error": "data invalida"}, status=400)
                holidays = load_holidays()
                holidays[key] = str(payload.get("name") or "Feriado").strip()
                save_holidays(holidays)
                return self.json(holidays_list())
            if self.path == "/api/vacations":
                if not self.require_edit():
                    return
                payload = self.read_body()
                student_id = normalize_id(payload.get("studentId"))
                start_date = date_key(payload.get("startDate"))
                end_date = date_key(payload.get("endDate") or payload.get("startDate"))
                if not student_id or not start_date or not end_date:
                    return self.json({"error": "studentId, startDate e endDate sao obrigatorios"}, status=400)
                vacations = load_vacations()
                item = {
                    "id": normalize_id(payload.get("id")) or f"{student_id}:{start_date}:{end_date}",
                    "studentId": student_id,
                    "startDate": min(start_date, end_date),
                    "endDate": max(start_date, end_date),
                    "notes": str(payload.get("notes") or "").strip(),
                }
                existing = next((vacation for vacation in vacations if vacation["id"] == item["id"]), None)
                if existing:
                    existing.update(item)
                else:
                    vacations.append(item)
                save_vacations(vacations)
                return self.json(vacations_list(load_data()))
            if self.path == "/api/notify/next":
                if not self.require_edit():
                    return
                return self.json({"results": notify_next(dry_run=False)})
            return self.json({"error": "rota nao encontrada"}, status=404)
        except Exception as error:
            return self.json({"error": str(error)}, status=500)

    def do_DELETE(self):
        try:
            if self.path.startswith("/api/users/"):
                if not self.require_admin():
                    return
                user_id = normalize_id(self.path.rsplit("/", 1)[-1])
                users = load_users()
                current = self.current_user()
                if current and normalize_id(current.get("id")) == user_id:
                    return self.json({"error": "nao e possivel remover o proprio usuario"}, status=400)
                target = next((item for item in users if item["id"] == user_id), None)
                if not target:
                    return self.json({"error": "usuario nao encontrado"}, status=404)
                if normalize_role(target.get("role")) == "admin":
                    admin_count = len([item for item in users if normalize_role(item.get("role")) == "admin"])
                    if admin_count <= 1:
                        return self.json({"error": "mantenha pelo menos um administrador"}, status=400)
                users = [item for item in users if item["id"] != user_id]
                save_users(users)
                return self.json([user_public_view(item) for item in users])
            if self.path.startswith("/api/holidays/"):
                if not self.require_edit():
                    return
                key = date_key(self.path.rsplit("/", 1)[-1])
                holidays = load_holidays()
                holidays.pop(key, None)
                save_holidays(holidays)
                return self.json(holidays_list())
            if self.path.startswith("/api/vacations/"):
                if not self.require_edit():
                    return
                vacation_id = normalize_id(self.path.rsplit("/", 1)[-1])
                vacations = load_vacations()
                vacations = [item for item in vacations if item["id"] != vacation_id]
                save_vacations(vacations)
                return self.json(vacations_list(load_data()))
            return self.json({"error": "rota nao encontrada"}, status=404)
        except Exception as error:
            return self.json({"error": str(error)}, status=500)

    def json(self, payload, status=200, headers=None):
        body = json.dumps(payload, ensure_ascii=False, default=str).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        for key, value in (headers or {}).items():
            self.send_header(key, value)
        self.end_headers()
        self.wfile.write(body)

    def send_local_file(self, file_path):
        image_root = IMAGES_DIR.resolve()
        try:
            file_path.relative_to(image_root)
        except ValueError:
            self.send_response(404)
            self.end_headers()
            return
        if not file_path.exists():
            self.send_response(404)
            self.end_headers()
            return
        content_type = "image/png"
        suffix = file_path.suffix.lower()
        if suffix in {".jpg", ".jpeg"}:
            content_type = "image/jpeg"
        elif suffix == ".webp":
            content_type = "image/webp"
        self.send_static_asset(file_path, content_type)

    def send_static_asset(self, file_path, content_type):
        if not file_path.exists():
            self.send_response(404)
            self.end_headers()
            return
        content = file_path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)


def serve():
    ensure_storage_dirs()
    port = int(CONFIG["PORT"])
    server = ThreadingHTTPServer((CONFIG["HOST"], port), Handler)
    print(f"Pão app em http://localhost:{port}")
    print(f"Fonte XLSX: {(ROOT / CONFIG['XLSX_PATH']).resolve()}")
    server.serve_forever()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["serve", "check", "notify"], nargs="?", default="serve")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    if args.command == "check":
        check_data()
    elif args.command == "notify":
        for result in notify_next(dry_run=args.dry_run):
            student = result.get("student") or {}
            print(f"{result['date']} | {result['product']} | {student.get('name')} | {result['status']} | {result.get('reason', '')}")
    else:
        serve()
