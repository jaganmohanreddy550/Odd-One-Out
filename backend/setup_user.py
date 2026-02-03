from hackathon.models import AppUser, AppUserMember
from hackathon.auth import hash_password

email = "jammalajaganmohan@gmail.com"
phone = "9989433698"

# Check if user already exists
existing_member = AppUserMember.objects.filter(email=email).first()
if existing_member:
    print(f"✅ User already exists!")
    print(f"Email: {email}")
    print(f"Password: hackathon2026")
    print(f"Username: {existing_member.user.username}")
    print(f"Team No: {existing_member.user.team_no}")
else:
    # Create user with password
    password = "hackathon2026"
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
    AppUserMember.objects.create(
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
