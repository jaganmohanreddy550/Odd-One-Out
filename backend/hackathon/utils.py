import json
import os
from django.conf import settings
from django.utils import timezone

LEADERBOARD_FILE = os.path.join(settings.BASE_DIR, 'leaderboard_data.json')

def get_leaderboard_data():
    if not os.path.exists(LEADERBOARD_FILE):
        return []
    try:
        with open(LEADERBOARD_FILE, 'r') as f:
            return json.load(f)
    except (json.JSONDecodeError, IOError):
        return []

def save_score(user_data, score):
    data = get_leaderboard_data()
    
    entry = {
        'username': user_data.get('username'),
        'team_no': user_data.get('team_no'),
        'score': score,
        'date': timezone.now().isoformat()
    }
    
    # Check if user already has a better score
    existing_idx = next((i for i, d in enumerate(data) if d['username'] == entry['username']), -1)
    
    if existing_idx >= 0:
        if data[existing_idx]['score'] < score:
            data[existing_idx] = entry # Update with better score
    else:
        data.append(entry)
    
    # Sort by score descending
    data.sort(key=lambda x: x['score'], reverse=True)
    
    # Keep top 50
    data = data[:50]
    
    with open(LEADERBOARD_FILE, 'w') as f:
        json.dump(data, f, indent=2)
    
    return data
