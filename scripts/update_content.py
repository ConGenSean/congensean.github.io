"""Update OpenAlex publications and WordPress RSS excerpts. No third-party Python packages."""
import json, os, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from pathlib import Path
from email.utils import parsedate_to_datetime
base=Path(__file__).resolve().parents[1]/'_data'
def fetch(url):
 req=urllib.request.Request(url,headers={'User-Agent':'PersonalResearchSite/1.0 (GitHub Actions)'})
 with urllib.request.urlopen(req,timeout=25) as r:return r.read()
author=os.getenv('OPENALEX_AUTHOR_ID','').strip()
if author:
 try:
  query=urllib.parse.urlencode({'filter':f'author.id:{author}','sort':'publication_date:desc','per_page':12})
  data=json.loads(fetch('https://api.openalex.org/works?'+query))
  pubs=[]
  for w in data.get('results',[]):
   doi=w.get('doi') or ''
   loc=w.get('primary_location') or {}
   source=loc.get('source') or {}
   pubs.append({'title':w.get('display_name') or 'Untitled','year':w.get('publication_year') or '', 'journal':source.get('display_name') or 'Publication','doi':doi.replace('https://doi.org/',''),'url':doi or w.get('id')})
  if pubs:(base/'publications.json').write_text(json.dumps(pubs,ensure_ascii=False,indent=2)+'\n')
  print('Updated publications:',len(pubs))
 except Exception as e:print('OpenAlex update failed; keeping existing data:',e)
try:
 xml=ET.fromstring(fetch('https://theg-cat.com/feed/'))
 posts=[]
 for item in xml.findall('./channel/item')[:3]:
  get=lambda k:(item.findtext(k) or '').strip()
  date=get('pubDate')
  try:date=parsedate_to_datetime(date).strftime('%d %b %Y')
  except Exception:pass
  posts.append({'title':get('title'),'url':get('link'),'date':date})
 if posts:(base/'blog_posts.json').write_text(json.dumps(posts,ensure_ascii=False,indent=2)+'\n')
 print('Updated blog posts:',len(posts))
except Exception as e:print('RSS update failed; keeping existing data:',e)
