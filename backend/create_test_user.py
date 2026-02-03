#!/usr/bin/env python
"""
Create a test user for hackathon login
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from hackathon.models import AppUser, AppUserMember
from hackathon.auth import hash_password

def create_test_user():
    # Check if user already exists
    email = "jammalajaganmohan@gmail.com"
    phone = "9989433698"
    
    existing_member = AppUserMember.objects.filter(email=email).first()
    if existing_member:
        print(f"User with email {email} already exists!")
        print(f"Username: {existing_member.user.username}")
        print(f"Team No: {existing_member.user.team_no}")
        return
    
    # Create user
    password = "hackathon2026"  # Default password
    salt_b64, hash_b64, iterations = hash_password(password)
    
    user = AppUser.objects.create(
        username="team4_user",
        team_no=4,
        password_salt_b64=salt_b64,
        password_hash_b64=hash_b64,
        password_iterations=iterations,
        is_active=True
    )
    
    # Create member
    member = AppUserMember.objects.create(
        user=user,
        member_id="1781125",
        name="Jammala Jagan Mohan Reddy",
        email=email,
        phone=phone
    )
    
    print("✅ Test user created successfully!")
    print(f"Email: {email}")
    print(f"Phone: {phone}")
    print(f"Password: {password}")
    print(f"Team No: {user.team_no}")

if __name__ == "__main__":
    create_test_user()
