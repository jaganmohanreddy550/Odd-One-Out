from django.core.management.base import BaseCommand
from hackathon.models import WordPair


class Command(BaseCommand):
    help = 'Seed word pairs for the game'

    def handle(self, *args, **options):
        # Clear existing data
        WordPair.objects.using('student').all().delete()
        
        # Antonyms - word4 is the odd one out (opposite meaning)
        antonyms = [
            ('Happy', 'Joyful', 'Cheerful', 'Sad'),
            ('Big', 'Large', 'Huge', 'Small'),
            ('Fast', 'Quick', 'Swift', 'Slow'),
            ('Hot', 'Warm', 'Burning', 'Cold'),
            ('Rich', 'Wealthy', 'Affluent', 'Poor'),
            ('Brave', 'Courageous', 'Fearless', 'Coward'),
            ('Beautiful', 'Pretty', 'Gorgeous', 'Ugly'),
            ('Smart', 'Intelligent', 'Clever', 'Dumb'),
            ('Bright', 'Shiny', 'Radiant', 'Dark'),
            ('Strong', 'Powerful', 'Mighty', 'Weak'),
        ]
        
        # Synonyms - word4 is the odd one out (different meaning)
        synonyms = [
            ('Happy', 'Glad', 'Joyful', 'Angry'),
            ('Quick', 'Fast', 'Rapid', 'Lazy'),
            ('Begin', 'Start', 'Commence', 'Finish'),
            ('Help', 'Assist', 'Aid', 'Harm'),
            ('Love', 'Adore', 'Cherish', 'Hate'),
        ]
        
        count = 0
        for w1, w2, w3, w4 in antonyms:
            WordPair.objects.using('student').create(
                word1=w1, word2=w2, word3=w3, word4=w4,
                pair_type='antonym', is_active=True
            )
            count += 1
        
        for w1, w2, w3, w4 in synonyms:
            WordPair.objects.using('student').create(
                word1=w1, word2=w2, word3=w3, word4=w4,
                pair_type='synonym', is_active=True
            )
            count += 1
        
        self.stdout.write(self.style.SUCCESS(f'Successfully created {count} word pairs!'))
