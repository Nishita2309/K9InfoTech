"""
courses/email_helper.py

Reusable email notification utility for K9 Info Tech Pvt Ltd.
Sends formatted HTML emails to configured admins whenever a booking or contact form is submitted.
"""

import logging
from django.core.mail import EmailMultiAlternatives
from django.conf import settings

logger = logging.getLogger(__name__)


def _get_admin_emails():
    """
    Returns list of admin emails from settings.
    Supports both ADMIN_EMAILS (list) and ADMIN_EMAIL (single string).
    """
    if hasattr(settings, 'ADMIN_EMAILS'):
        return settings.ADMIN_EMAILS
    if hasattr(settings, 'ADMIN_EMAIL'):
        return [settings.ADMIN_EMAIL]
    return []


# ── Booking Email ────────────────────────────────────────────────────────────

def send_booking_email(data: dict) -> bool:
    """
    Send a booking notification email to all admins.

    Expected keys in data:
        booking_type, name, email, phone, course, mode,
        preferred_date, preferred_time, message, received_at
    """
    try:
        recipients = _get_admin_emails()
        if not recipients:
            logger.warning("[Email] No admin emails configured in settings.")
            return False

        subject = f"🔔 New Booking — {data.get('booking_type', 'Demo')} | K9 Info Tech Pvt Ltd"

        text_body = f"""
New Booking Request — K9 Info Tech Pvt Ltd

Booking Type   : {data.get('booking_type', 'N/A')}
Course         : {data.get('course', 'N/A')}
Mode           : {data.get('mode', 'N/A')}
Preferred Date : {data.get('preferred_date', 'N/A')}
Preferred Time : {data.get('preferred_time', 'N/A')}

Student Details
---------------
Name  : {data.get('name', 'N/A')}
Email : {data.get('email', 'N/A')}
Phone : {data.get('phone', 'N/A')}

Message
-------
{data.get('message', 'No additional notes')}

Received At : {data.get('received_at', 'N/A')}

Please login to the admin panel to confirm or cancel this booking.
        """.strip()

        html_body = f"""
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{ font-family: 'Segoe UI', Arial, sans-serif; background: #f0f4f8; padding: 24px 16px; }}
    .container {{ max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 30px rgba(0,0,0,0.10); }}
    .header {{ background: linear-gradient(135deg, #0057D9 0%, #F5A623 100%); padding: 36px 40px; text-align: center; }}
    .header h1 {{ color: #ffffff; font-size: 24px; font-weight: 700; margin-bottom: 6px; }}
    .body {{ padding: 36px 40px; }}
    .section-title {{ font-size: 11px; font-weight: 700; text-transform: uppercase; color: #0057D9; margin-bottom: 10px; }}
    .row {{ display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #f1f5f9; gap: 12px; }}
    .label {{ color:#64748b; min-width:140px; font-weight:600; }}
    .value {{ color:#1e293b; font-weight:600; text-align:right; }}
    .message-box {{ background:#f5f7ff; border-left:4px solid #0057D9; padding:12px 14px; border-radius:0 8px 8px 0; color:#334155; }}
    .footer {{ text-align:center; font-size:12px; color:#94a3b8; margin-top:18px; }}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>New Booking Request</h1>
      <p>K9 Info Tech Pvt Ltd</p>
    </div>
    <div class="body">
      <div class="section-title">Course Details</div>
      <div class="row"><div class="label">Course</div><div class="value">{data.get('course', 'N/A')}</div></div>
      <div class="row"><div class="label">Mode</div><div class="value">{data.get('mode', 'N/A')}</div></div>
      <div class="row"><div class="label">Preferred Date</div><div class="value">{data.get('preferred_date', 'Not specified')}</div></div>
      <div class="row"><div class="label">Preferred Time</div><div class="value">{data.get('preferred_time', 'Not specified')}</div></div>

      <div style="height:12px"></div>
      <div class="section-title">Student Details</div>
      <div class="row"><div class="label">Name</div><div class="value">{data.get('name', 'N/A')}</div></div>
      <div class="row"><div class="label">Email</div><div class="value">{data.get('email', 'N/A')}</div></div>
      <div class="row"><div class="label">Phone</div><div class="value">{data.get('phone', 'N/A')}</div></div>

      <div style="height:12px"></div>
      <div class="section-title">Message</div>
      <div class="message-box">{data.get('message', 'No additional notes provided.')}</div>

      <div class="footer">Received at {data.get('received_at', 'N/A')}</div>
    </div>
    <div class="footer">© 2026 K9 Info Tech Pvt Ltd — This is an automated notification.</div>
  </div>
</body>
</html>
        """

        email = EmailMultiAlternatives(subject=subject, body=text_body, from_email=settings.DEFAULT_FROM_EMAIL, to=recipients)
        email.attach_alternative(html_body, "text/html")
        email.send(fail_silently=False)

        logger.info(f"[Email] Booking notification sent to {recipients} for {data.get('name')}")
        return True

    except Exception as e:
        logger.error(f"[Email] Failed to send booking email: {e}")
        return False


# ── Contact Email ────────────────────────────────────────────────────────────

def send_contact_email(data: dict) -> bool:
    """
    Send a contact form notification email to all admins.

    Expected keys in data:
        name, email, phone, subject, message, received_at
    """
    try:
        recipients = _get_admin_emails()
        if not recipients:
            logger.warning("[Email] No admin emails configured in settings.")
            return False

        subject = f"📬 New Contact — {data.get('subject', 'General Inquiry')} | K9 Info Tech Pvt Ltd"

        text_body = f"""
New Contact Message — K9 Info Tech Pvt Ltd

Name    : {data.get('name', 'N/A')}
Email   : {data.get('email', 'N/A')}
Phone   : {data.get('phone', 'Not provided')}
Subject : {data.get('subject', 'N/A')}

Message
-------
{data.get('message', 'N/A')}

Received At : {data.get('received_at', 'N/A')}
        """.strip()

        html_body = f"""
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{ font-family: 'Segoe UI', Arial, sans-serif; background: #f0f4f8; padding: 24px 16px; }}
    .container {{ max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 30px rgba(0,0,0,0.10); }}
    .header {{ background: linear-gradient(135deg, #0057D9 0%, #F5A623 100%); padding: 36px 40px; text-align: center; }}
    .header h1 {{ color: #ffffff; font-size: 24px; font-weight: 700; margin-bottom: 6px; }}
    .body {{ padding: 36px 40px; }}
    .section-title {{ font-size: 11px; font-weight: 700; text-transform: uppercase; color: #0057D9; margin-bottom: 10px; }}
    .row {{ display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #f1f5f9; gap: 12px; }}
    .label {{ color:#64748b; min-width:140px; font-weight:600; }}
    .value {{ color:#1e293b; font-weight:600; text-align:right; }}
    .message-box {{ background:#f5f7ff; border-left:4px solid #0057D9; padding:12px 14px; border-radius:0 8px 8px 0; color:#334155; }}
    .footer {{ text-align:center; font-size:12px; color:#94a3b8; margin-top:18px; }}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>New Contact Message</h1>
      <p>K9 Info Tech Pvt Ltd</p>
    </div>
    <div class="body">
      <div class="section-title">Sender Details</div>
      <div class="row"><div class="label">Name</div><div class="value">{data.get('name', 'N/A')}</div></div>
      <div class="row"><div class="label">Email</div><div class="value">{data.get('email', 'N/A')}</div></div>
      <div class="row"><div class="label">Phone</div><div class="value">{data.get('phone', 'Not provided')}</div></div>
      <div class="row"><div class="label">Subject</div><div class="value">{data.get('subject', 'N/A')}</div></div>

      <div style="height:12px"></div>
      <div class="section-title">Message</div>
      <div class="message-box">{data.get('message', 'No message provided.')}</div>

      <div class="footer">Received at {data.get('received_at', 'N/A')}</div>
    </div>
    <div class="footer">© 2026 K9 Info Tech Pvt Ltd — This is an automated notification.</div>
  </div>
</body>
</html>
        """

        email = EmailMultiAlternatives(subject=subject, body=text_body, from_email=settings.DEFAULT_FROM_EMAIL, to=recipients)
        email.attach_alternative(html_body, "text/html")
        email.send(fail_silently=False)

        logger.info(f"[Email] Contact notification sent to {recipients} for {data.get('name')}")
        return True

    except Exception as e:
        logger.error(f"[Email] Failed to send contact email: {e}")
        return False
