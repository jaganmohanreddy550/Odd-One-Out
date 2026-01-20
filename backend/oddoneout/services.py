import random
from django.db import connection

def fetch_random_round():
    """
    Fetch one word row and construct an odd-one-out round.
    """

    with connection.cursor() as cursor:
        cursor.execute("""
            SELECT 
                anchor_word,
                synonym1, synonym2, synonym3, synonym4,
                antonym1, antonym2, antonym3, antonym4
            FROM sortonym_words
            ORDER BY RAND()
            LIMIT 1
        """)
        row = cursor.fetchone()

    if not row:
        return None

    (
        anchor_word,
        syn1, syn2, syn3, syn4,
        ant1, ant2, ant3, ant4
    ) = row

    synonyms = [syn1, syn2, syn3, syn4]
    synonyms = [s for s in synonyms if s]
    chosen_synonyms = random.sample(synonyms, 3)

    antonyms = [ant1, ant2, ant3, ant4]
    antonyms = [a for a in antonyms if a]
    odd_word = random.choice(antonyms)

    words = chosen_synonyms + [odd_word]
    random.shuffle(words)

    return {
        "words": words,
        "correct_answer": odd_word,
        "anchor_word": anchor_word
    }
