`gen_audio.py` erzeugt die Dateien in `audio/` mit Piper (`pip install piper-tts`, dazu die Stimmen
`de_DE-thorsten-high` und `en_US-ljspeech-high`, z. B. aus den sherpa-onnx `tts-models`-Releases).
Aufruf: `python3 gen_audio.py ../audio liste.json`, wobei `liste.json` eine Liste von `["de"|"en", "Text"]` ist.
Bereits vorhandene Dateien werden übersprungen, neue Wörter brauchen also nur einen erneuten Lauf.
