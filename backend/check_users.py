import os
import sys
import django

sys.path.insert(0, os.path.dirname(__file__))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from hackathon.models import AppUser, AppUserMember

users = AppUser.objects.all()
print(f'Total users in database: {users.count()}\n')

for user in users:
    print(f'Username: {user.username}')
    print(f'Team No: {user.team_no}')
    print(f'Members:')
    for member in user.members.all():
        print(f'  - Name: {member.name}')
        print(f'    Email: {member.email}')
        print(f'    Phone: {member.phone}')
    print()
