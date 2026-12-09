import sys, json, hashlib, os, subprocess, warnings
warnings.filterwarnings('ignore')
import numpy as np
from piper import PiperVoice
M='/tmp/tts/m'
def mk(name):
    d=f'{M}/vits-piper-{name}'
    return PiperVoice.load(f'{d}/{name}.onnx', config_path=f'{d}/{name}.onnx.json')
def key(lang,text): return hashlib.sha1((lang+'|'+text).encode()).hexdigest()[:12]
def synth(v,text,out):
    chunks=list(v.synthesize(text))
    s=np.concatenate([c.audio_float_array for c in chunks]); sr=chunks[0].sample_rate
    idx=np.where(np.abs(s)>0.01)[0]
    if len(idx): s=s[max(0,idx[0]-300):idx[-1]+1200]
    pcm=(np.clip(s,-1,1)*32767).astype('<i2').tobytes()
    p=subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-b:a','40k',out],input=pcm)
    assert p.returncode==0, text
if __name__=='__main__':
    outdir=sys.argv[1]; items=json.load(open(sys.argv[2]))
    os.makedirs(outdir,exist_ok=True)
    vs={'de':mk('de_DE-thorsten-high'),'en':mk('en_US-ljspeech-high')}
    n=0
    for lang,text in items:
        f=f'{outdir}/{key(lang,text)}.mp3'
        if os.path.exists(f): continue
        synth(vs[lang],text,f); n+=1
        if n%100==0: print(n,flush=True)
    print('done',n)
