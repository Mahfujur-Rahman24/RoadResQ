# RoadResQ – Leaflet Map Integration (বাংলা)

এই সংস্করণে OpenStreetMap + Leaflet map যুক্ত করা হয়েছে।

## কী কী পরিবর্তন হয়েছে

1. `client/src/components/MapView.jsx` – reusable Leaflet map component.
2. `client/src/main.jsx` – Leaflet stylesheet import.
3. `client/src/App.jsx` – আগের illustrative `MapVisual`-এর জায়গায় real Leaflet map; Report Form-এ GPS, Photon location suggestions, map click করে pin selection এবং coordinate state.
4. `client/src/styles.css` – map ও location suggestion-এর styling.
5. `client/package.json` – `leaflet` এবং `react-leaflet` dependencies.

## PC-তে চালানোর নিয়ম

Project folder extract করার পর terminal-এ:

```cmd
cd client
npm install
npm run dev
```

Backend চালু রাখতে আলাদা terminal-এ:

```cmd
cd server
npm install
npm run dev
```

MongoDB Atlas connection-এর জন্য `server/.env`-এ নিজের valid `MONGO_URI` থাকতে হবে।

## Location কীভাবে কাজ করে

- Report Form-এ `Use GPS` চাপলে browser-এর Geolocation API ব্যবহার হবে।
- Location permission Allow করতে হবে।
- Location text লিখলে Photon geocoding service থেকে suggestion আসবে।
- Suggestion বাছাই করলে latitude/longitude form state-এ থাকবে।
- Map-এ click করলেও latitude/longitude নেওয়া হবে এবং Photon reverse lookup দিয়ে address খোঁজা হবে।
- Submit করার সময় `lat` ও `lng` `/api/incidents` POST request-এ যাবে।
- Server-এর বর্তমান Incident model-এ `lat` ও `lng` field আগে থেকেই আছে এবং POST route সেগুলো save করে। তাই এই map feature-এর জন্য নতুন MongoDB collection বা schema field লাগবে না।

## কোন কোন জায়গায় map দেখা যাবে

- Home hero map
- Home accident locations map
- Report form location picker map
- Report form side preview map
- Live Incidents map
- Incident Details map
- Responder selected incident map
- Admin accident hotspots map

কোনো report-এর `lat`/`lng` না থাকলে সেটির marker দেখানো যাবে না। পুরোনো database reports-এর coordinates না থাকলে সেগুলোতে GPS coordinates যোগ/সংশোধন না করা পর্যন্ত map marker আসবে না।

## গুরুত্বপূর্ণ সীমাবদ্ধতা

- GPS-এর জন্য browser permission এবং secure context দরকার। `localhost` সাধারণত secure context; public deployment-এ HTTPS ব্যবহার করতে হবে।
- Photon এবং OpenStreetMap tile server-এর জন্য internet connection দরকার। এগুলো demo/development-এর জন্য; emergency-grade production service হিসেবে ব্যবহারের আগে তাদের usage policy, capacity ও availability যাচাই করতে হবে।
- Map marker কেবল report-এর saved coordinate দেখায়; এটি ambulance-এর live GPS tracking বা turn-by-turn navigation নয়।
- এই পরিবেশে dependency install/build verification শেষ করা যায়নি; নিজের PC-তে `npm install` ও `npm run build` চালিয়ে যাচাই করতে হবে।
