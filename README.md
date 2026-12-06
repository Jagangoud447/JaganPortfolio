# JaganPortfolio — Django Developer Portfolio

A responsive, dark-themed developer portfolio built with Django, HTML, CSS and JavaScript.

## Included
- Responsive navigation and mobile menu
- Animated hero/typewriter effect and scroll reveal
- About, experience, education, skills, projects and certifications
- Resume PDF preview/download placeholder
- FAQ chatbot with local scripted answers (not an external AI model)
- Contact form saved to the Django database
- Django admin view for contact messages
- SQLite by default; optional MySQL configuration

## 1. Open in VS Code
Extract the ZIP, open the `JaganPortfolio` folder in VS Code, then open the terminal in that folder.

## 2. Create and activate a virtual environment

Windows PowerShell:
```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, use:
```powershell
.venv\Scripts\activate.bat
```

## 3. Install packages
```powershell
pip install -r requirements.txt
```

## 4. Configure environment
Copy `.env.example` to `.env`. SQLite is selected by default, so no database setup is required for the first run.

## 5. Create database tables and run
```powershell
python manage.py makemigrations portfolio
python manage.py migrate
python manage.py runserver
```
Open http://127.0.0.1:8000/

## 6. View contact form submissions
Create an admin account:
```powershell
python manage.py createsuperuser
```
Then open http://127.0.0.1:8000/admin/ and sign in. Contact messages appear under Contact messages.

## 7. Switch to MySQL (optional)
1. Create a database in MySQL Workbench:
```sql
CREATE DATABASE portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
2. Install the MySQL driver:
```powershell
pip install mysqlclient
```
If `mysqlclient` does not install on your Windows setup, keep SQLite initially or ask for help configuring a compatible MySQL driver.
3. In `.env`, set:
```env
DB_ENGINE=mysql
DB_NAME=portfolio
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_HOST=127.0.0.1
DB_PORT=3306
```
4. Run:
```powershell
python manage.py migrate
```

## 8. Personalize before publishing
Search the project for `YOUR` and `Add your`:
- `portfolio/views.py`: name, role, location, email, GitHub, LinkedIn, internship details, education, skills, project links and certification details.
- `static/files/resume.pdf`: replace the sample PDF with your actual resume, keeping the filename `resume.pdf`.
- `static/images/`: add your profile image if you want one. The hero currently uses a stylized initials placeholder.
- `templates/portfolio/index.html`: edit the displayed initials `JG` in the hero card if desired.
- `static/css/style.css`: change colors in the `:root` variables.

## Important notes
- The chatbot is a small local FAQ assistant with predefined answers. It does not use an LLM or send chat messages to an external service.
- The contact form saves messages in the database; it does not email them automatically.
- The supplied resume PDF is a clearly marked placeholder, not a finished personal resume.
- Before public deployment, set a strong `SECRET_KEY`, `DEBUG=False`, configure `ALLOWED_HOSTS`, use HTTPS, and configure static files/database for your hosting provider.
