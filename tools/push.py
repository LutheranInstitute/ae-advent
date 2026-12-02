import sys, os, json, base64, hashlib
sys.path.insert(0,'/workspace/work/dots/push'); import mcp
mcp.init()
REPO='/repos/LutheranInstitute/ae-advent'; ROOT='/workspace/work/ae-advent'
def d(r): return (r.get('data') or {}).get('data', r.get('data'))
step=sys.argv[1]
if step=='create':
    r=mcp.gh('POST','/user/repos',{'name':'ae-advent','description':'æ Advent · æ://advent 2026 — 12 original puzzles from the æ:// #OSW context, inspired by Advent of Code. ES/EN. #opensourceware','homepage':'https://lutheraninstitute.github.io/ae-advent/','auto_init':True,'has_wiki':False})
    x=d(r); print(x.get('full_name'), x.get('default_branch'), str(x)[:300] if not x.get('full_name') else '')
elif step=='push':
    msg=sys.argv[2]
    files=[]
    for dp,_,fs in os.walk(ROOT):
        if '/.git' in dp or '__pycache__' in dp: continue
        for f in fs: files.append(os.path.relpath(os.path.join(dp,f),ROOT))
    files.sort(); tree=[]
    for p in files:
        b=open(os.path.join(ROOT,p),'rb').read(); local=hashlib.sha1(b'blob %d\0'%len(b)+b).hexdigest()
        r=mcp.gh('POST',REPO+'/git/blobs',{'content':base64.b64encode(b).decode(),'encoding':'base64'}); sha=d(r).get('sha')
        print(p,len(b),sha==local); assert sha==local, str(r)[:300]
        tree.append({'path':p,'mode':'100755' if p.endswith(('test.js','solve.js')) else '100644','type':'blob','sha':sha})
    head=d(mcp.gh('GET',REPO+'/git/ref/heads/main'))['object']['sha']
    t=d(mcp.gh('POST',REPO+'/git/trees',{'tree':tree}))['sha']
    c=d(mcp.gh('POST',REPO+'/git/commits',{'message':msg,'tree':t,'parents':[head]}))['sha']
    r=d(mcp.gh('PATCH',REPO+'/git/refs/heads/main',{'sha':c,'force':False}))
    print('commit',c,r.get('object',{}).get('sha'))
elif step=='pages':
    r=mcp.gh('POST',REPO+'/pages',{'source':{'branch':'main','path':'/'}}); print(str(d(r))[:300])
    r=mcp.gh('PUT',REPO+'/topics',{'names':['opensourceware','osw','puzzles','advent-calendar','programming-puzzles','game','bilingual','espanol','ae']}); print(str(d(r))[:200])
elif step=='status':
    print(str(d(mcp.gh('GET',REPO+'/pages')))[:400]); print(str(d(mcp.gh('GET',REPO+'/pages/builds/latest')))[:300])
