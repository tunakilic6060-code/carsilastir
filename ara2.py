import json, urllib.request, urllib.parse, re, html, time, sys
UA={'User-Agent':'carsilastir-photo-fetch/1.0 (static site build script; one-off)'}
def api(params):
    params.update(format='json', formatversion=2)
    data=urllib.parse.urlencode(params).encode()
    for i in range(8):
        try: return json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php',data=data,headers=UA),timeout=60))
        except urllib.error.HTTPError as e:
            if e.code!=429: raise
            time.sleep(int(e.headers.get('retry-after','60'))+5)
for q in sys.argv[1:]:
    r=api(dict(action='query',generator='search',gsrnamespace=6,gsrsearch=q+' filetype:bitmap',gsrlimit=12,prop='imageinfo',iiprop='url|extmetadata|size',iiurlwidth=1280))
    print('##',q)
    for p in sorted(r.get('query',{}).get('pages',[]),key=lambda p:p.get('index',0)):
        ii=p['imageinfo'][0]; md=ii['extmetadata']
        a=re.sub(r'\s+',' ',re.sub('<[^>]+>','',html.unescape(md.get('Artist',{}).get('value','')))).strip()
        print(' ',p['title'][5:][:75],ii['width'],'x',ii['height'],'|',md.get('LicenseShortName',{}).get('value',''),'|',a[:25],'|',(ii.get('thumburl') or '').split('?')[0])
    time.sleep(5)
