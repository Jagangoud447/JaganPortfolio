
import json
import time
import html
import urllib.request
import urllib.error

from django.conf import settings
from django.contrib import messages
from django.shortcuts import render, redirect
from django.views.decorators.http import require_POST

from .models import ContactMessage


def send_via_sendliberty(to_email, subject, message):
    api_key = getattr(settings, "SENDLIBERTY_API_KEY", "")

    if not api_key:
        raise Exception("SENDLIBERTY_API_KEY is not configured.")

    url = "https://sendliberty.com/api/send"

    payload = {
        "from": settings.DEFAULT_FROM_EMAIL,
        "to": to_email,
        "subject": subject,
        "text": message,
        "html": f"<pre>{html.escape(message)}</pre>",
    }

    request_data = json.dumps(payload).encode("utf-8")

    req = urllib.request.Request(
        url,
        data=request_data,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=20) as response:
            response_body = response.read().decode("utf-8")
            print("SENDLIBERTY RESPONSE:", response_body)
            return response.status

    except urllib.error.HTTPError as e:
        error_details = e.read().decode("utf-8", errors="replace")
        raise Exception(
            f"Sendliberty API error {e.code}: {error_details}"
        )

    except urllib.error.URLError as e:
        raise Exception(f"Email connection error: {e.reason}")


def home(request):
    context = {
        "profile": {
            "name": "YOUR NAME",
            "role": "Python & Django Developer",
            "tagline": "I build useful, thoughtful and user-friendly web experiences.",
            "location": "Hyderabad, India",
            "email": "your.email@example.com",
            "github": "https://github.com/YOUR_GITHUB",
            "linkedin": "https://www.linkedin.com/in/YOUR_LINKEDIN/",
        },
        "skills": [
            {"group": "Programming", "items": ["Python", "SQL", "DSA"]},
            {"group": "Backend", "items": ["Django", "REST APIs"]},
            {"group": "Frontend", "items": ["HTML5", "CSS3", "JavaScript", "Bootstrap"]},
            {"group": "Database & Tools", "items": ["MySQL", "Git", "GitHub", "VS Code"]},
        ],
        "projects": [
            {
                "name": "HungerLink",
                "type": "Healthcare / Social Impact",
                "description": "A food-rescue platform concept that helps connect surplus food with people and organizations who can use it.",
                "stack": ["Python", "Django", "REST API", "MySQL"],
                "github": "https://github.com/YOUR_GITHUB",
                "demo": "",
                "number": "01",
            },
            {
                "name": "HostelFix",
                "type": "Web Application",
                "description": "A hostel complaint-management application for submitting, tracking and managing maintenance requests.",
                "stack": ["Python", "Django", "MySQL", "HTML", "CSS"],
                "github": "https://github.com/YOUR_GITHUB",
                "demo": "",
                "number": "02",
            },
        ],
        "experience": [
            {
                "role": "Intern",
                "company": "Advorix",
                "period": "3-month internship",
                "description": "Add your internship responsibilities, tools used and key outcomes here.",
            }
        ],
        "education": [
            {
                "degree": "B.Tech – Information Technology",
                "institution": "Malla Reddy University",
                "period": "Add your study years",
                "detail": "Add your CGPA or relevant academic highlights.",
            }
        ],
        "certifications": [
            {
                "name": "Cambridge English B2",
                "issuer": "Cambridge",
                "detail": "Add credential details or certificate link."
            },
            {
                "name": "Hackathon Volunteer",
                "issuer": "Add event name",
                "detail": "Add your role and event details."
            },
        ],
    }

    return render(request, "portfolio/index.html", context)


@require_POST
def contact(request):
    name = request.POST.get("name", "").strip()
    email = request.POST.get("email", "").strip()
    subject = request.POST.get("subject", "").strip()
    message = request.POST.get("message", "").strip()

    # Validate form fields
    if not name or not email or not message:
        messages.error(
            request,
            "Please complete your name, email and message."
        )
        return redirect("/#contact")

    if len(name) > 120 or len(subject) > 180 or len(message) > 5000:
        messages.error(request, "One or more fields are too long.")
        return redirect("/#contact")

    # Save message in database
    ContactMessage.objects.create(
        name=name,
        email=email,
        subject=subject,
        message=message
    )

    receiver_email = settings.CONTACT_RECEIVER_EMAIL

    try:
        # Send notification email to portfolio owner
        send_via_sendliberty(
            to_email=receiver_email,
            subject=f"New portfolio message from {name}",
            message=(
                f"You received a new message through your portfolio.\n\n"
                f"Name: {name}\n"
                f"Email: {email}\n"
                f"Subject: {subject or 'No subject'}\n\n"
                f"Message:\n{message}"
            ),
        )

        # Respect Gmail's sending rate limit
        time.sleep(1.1)

        # Send confirmation email to visitor
        send_via_sendliberty(
            to_email=email,
            subject="Thank you for contacting me!",
            message=(
                f"Hi {name},\n\n"
                "Thank you for contacting me through my portfolio.\n"
                "I have received your message and will get back to you soon.\n\n"
                "Best regards,\n"
                "Jagan Goud"
            ),
        )

        messages.success(
            request,
            "Thank you! Your message was saved and emails were sent successfully."
        )

    except Exception as e:
        print("EMAIL ERROR:", e)

        messages.error(
            request,
            "Your message was saved, but email delivery failed."
        )

    return redirect("/#contact")
