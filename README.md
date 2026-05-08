# Pão App

Aplicação própria para acompanhar a escala do pão, registrar entregas, controlar férias/feriados e enviar avisos por WhatsApp via Evolution API.

O app não depende do AppSheet. A fonte inicial pode ser o XLSX exportado da Google Sheet, configurado por `XLSX_PATH`.

## Como rodar

```powershell
cd "caminho\para\pao-app"
python app.py serve
```

Abra:

```text
http://localhost:3333
```

## Configuração

Copie `.env.example` para `.env` e ajuste conforme o ambiente.

Variáveis principais:

- `APP_DATA_DIR`: pasta onde ficam `holidays.json`, `vacations.json`, `delivery-records.json`, `students.json`, `users.json` e `auth-secret.txt`.
- `APP_IMAGES_DIR`: pasta onde ficam as fotos dos colaboradores.
- `HOST`: endereço de bind do servidor, por exemplo `0.0.0.0` para rede local.
- `PORT`: porta do servidor, padrão `3333`.
- `XLSX_PATH`: caminho da planilha base.
- `BOOTSTRAP_ADMIN_USERNAME`: usuário inicial do primeiro administrador, opcional.
- `BOOTSTRAP_ADMIN_PASSWORD`: senha inicial do primeiro administrador, opcional.
- `BOOTSTRAP_ADMIN_NAME`: nome exibido do primeiro administrador, opcional.
- `SESSION_DAYS`: tempo de validade do login, padrão `7`.

Exemplo:

```powershell
$env:APP_DATA_DIR="D:\pao-app-data"
$env:APP_IMAGES_DIR="D:\pao-app-images"
$env:HOST="0.0.0.0"
python app.py serve
```

## Segurança e dados

- A pasta `data/` e o arquivo `.env` não devem ser versionados.
- As senhas ficam armazenadas como hash PBKDF2.
- O segredo de sessão fica em `auth-secret.txt`, dentro de `APP_DATA_DIR`.
- Upload de imagem é validado por tipo, extensão e tamanho.
- O serviço de imagem só entrega arquivos dentro do diretório configurado para fotos.
- Existem perfis `Somente visualizar`, `Pode alterar` e `Administrador`.
- Se não houver usuários cadastrados, a tela inicial libera o cadastro do primeiro administrador.
- Para expor na internet, use firewall/reverse proxy com HTTPS.

## Comandos úteis

```powershell
python app.py check
python app.py notify --dry-run
python app.py notify
```

## Regras implementadas

- Inativos ficam no histórico, mas não entram na fila ativa.
- A fila normal do pão usa colaboradores ativos com `Ordem > 0`.
- `StatusChamada` é tratado apenas como campo de gatilho legado.
- O colaborador configurado em `PAO_DE_QUEIJO_FRIDAY_STUDENT_ID` recebe responsabilidade fixa de `Pão de Queijo` em toda sexta-feira útil.
- Feriados cadastrados são ignorados no planejamento.
- Períodos de férias retiram o colaborador da escala durante o intervalo.
- Registros feitos no app ficam em `delivery-records.json`, sem alterar o XLSX.
- Novos colaboradores e edições da fila ficam em `students.json`, sem alterar o XLSX.
- A notificação olha sempre para a próxima data existente na escala que não esteja cadastrada como feriado.

