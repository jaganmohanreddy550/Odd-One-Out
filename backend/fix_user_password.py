import os
import sys
import django

sys.path.insert(0, os.path.dirname(__file__))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from hackathon.models import AppUser, AppUserMember
from hackathon.auth import hash_password

# Delete existing test user
print("Deleting old test user...")
AppUser.objects.filter(username="team4_user").delete()

# Create user with CORRECT password: Team@004
email = "jammalajaganmohan@gmail.com"
phone = "9989433698"
password = "Team@004"  # CORRECT PASSWORD

salt_b64, hash_b64, iterations = hash_password(password)

user = AppUser.objects.create(
    username="team4_user",
    team_no=4,
    password_salt_b64=salt_b64,
    password_hash_b64=hash_b64,
    password_iterations=iterations,
    is_active=True
)

AppUserMember.objects.create(
    user=user,
    member_id="1781125",
    name="Jammala Jagan Mohan Reddy",
    email=email,
    phone=phone
)

print("✅ User account created with CORRECT credentials!")
print(f"Email: {email}")
print(f"Phone: {phone}")
print(f"Password: {password}")
print(f"Team No: {user.team_no}")
