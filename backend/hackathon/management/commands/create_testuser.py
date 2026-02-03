from django.core.management.base import BaseCommand
from hackathon.models import AppUser, AppUserMember
from hackathon.auth import hash_password


class Command(BaseCommand):
    help = 'Create a test user for Team 4'

    def handle(self, *args, **options):
        email = "jammalajaganmohan@gmail.com"
        phone = "9989433698"
        
        # Check if user already exists
        existing_member = AppUserMember.objects.filter(email=email).first()
        if existing_member:
            self.stdout.write(self.style.WARNING(f"User with email {email} already exists!"))
            self.stdout.write(f"Username: {existing_member.user.username}")
            self.stdout.write(f"Team No: {existing_member.user.team_no}")
            self.stdout.write(f"Password: hackathon2026")
            return
        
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
        
        self.stdout.write(self.style.SUCCESS('✅ Test user created successfully!'))
        self.stdout.write(f"Email: {email}")
        self.stdout.write(f"Phone: {phone}")
        self.stdout.write(f"Password: {password}")
        self.stdout.write(f"Team No: {user.team_no}")
