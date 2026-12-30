# 27 Letters
**Edit:** top of script.js. Put photos in assets/ and add `photo:"assets/name.jpg"` to a day (also add the file to FILES in service-worker.js for offline use).
**Run:** in this folder run `python3 -m http.server 8000`, open http://localhost:8000
**Test:** set `devDate:"2027-01-10"` in script.js (shows a Reset button under About). Set it back to "" afterwards.
**Deploy (free, HTTPS):** drag the folder onto app.netlify.com/drop, or push it to a GitHub repository and enable Settings > Pages.
**Install on iPhone:** open the link in Safari, Share, Add to Home Screen. Open it once from that icon while online.
**Updating:** bump V in service-worker.js, re-upload, then open the app twice.
**Privacy:** locks follow the phone's date; someone who changes the date or reads the source code can peek. Hosted files are public to anyone with the link.
