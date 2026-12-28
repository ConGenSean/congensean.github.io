"""Refresh public iNaturalist observations for a GitHub Pages gallery."""
import json, os, urllib.parse, urllib.request
from pathlib import Path

username = os.environ.get('INATURALIST_USERNAME', '').strip()
output = Path(__file__).resolve().parents[1] / '_data' / 'inaturalist_observations.json'
if not username:
    raise SystemExit('Set repository Actions variable INATURALIST_USERNAME before running.')
params = urllib.parse.urlencode({'user_id': username, 'photos': 'true', 'per_page': 60,
                                 'order_by': 'created_at', 'order': 'desc'})
url = 'https://api.inaturalist.org/v1/observations?' + params
req = urllib.request.Request(url, headers={'User-Agent': 'SeanBuckleyResearchWebsite/1.0', 'Accept': 'application/json'})
with urllib.request.urlopen(req, timeout=40) as response:
    data = json.load(response)
records = []
for obs in data.get('results', []):
    photos = obs.get('photos') or []
    if not photos:
        continue
    photo = photos[0]
    taxon = obs.get('taxon') or {}
    image = photo.get('url') or ''
    if not image.startswith('https://'):
        continue
    # API URLs commonly use /square; use /medium for a larger thumbnail.
    image = image.replace('/square.', '/medium.')
    oid = obs.get('id')
    if not isinstance(oid, int):
        continue
    records.append({
        'id': oid,
        'url': f'https://www.inaturalist.org/observations/{oid}',
        'image': image,
        'scientific_name': taxon.get('name') or obs.get('species_guess') or 'Identification pending',
        'common_name': taxon.get('preferred_common_name') or '',
        'group': taxon.get('iconic_taxon_name') or 'Other',
        'quality_grade': obs.get('quality_grade') or '',
        'observed_on': obs.get('observed_on') or '',
        'place': obs.get('place_guess') or '',
        'photo_attribution': photo.get('attribution') or '',
        'photo_license': photo.get('license_code') or '',
    })
if not records:
    raise SystemExit('No public observations with photos returned; existing data retained.')
output.write_text(json.dumps(records[:48], ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'Updated {len(records[:48])} observations for {username}')
