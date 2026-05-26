# FlunkCie™ · Keep it coming.

> De officiële website van de FlunkCie — de enige echte Flunkybal commissie van AEGEE-Amsterdam.

---

## Stack

| Laag | Technologie |
|---|---|
| Frontend | Vanilla HTML/CSS/JS — geen framework, geen build step |
| Backend | Node.js + Express (static files + content API) |
| Content | `content.json` — platte JSON, gemount als Docker volume |
| Deployment | Docker + Docker Compose |

---

## Lokaal draaien

**Zonder Docker:**
```bash
npm install
npm run dev
# → http://localhost:3000
```

**Met Docker:**
```bash
docker compose up --build
# → http://localhost:3000
```

---

## Admin panel

Beschikbaar op `/admin`. Wachtwoord wordt ingesteld via de `ADMIN_PASSWORD` environment variable (default: `flunkcie`).

Via het admin panel kun je beheren:
- **Borrels** — kalender met evenementen, datum, locatie en RSVP-status
- **Roster** — spelerprofielen met foto, stats en bio
- **Leaderboard** — ranking, accuracy, BPM en recente vorm
- **Regels** — het officiële FlunkyBall reglement
- **Hero Stats** — de vier grote getallen op de homepage

Wijzigingen worden direct opgeslagen in `content.json`.

---

## Productie deployment

Zet `ADMIN_PASSWORD` als environment variable voor de container:

```bash
ADMIN_PASSWORD=geheimwachtwoord docker compose up -d
```

Of via een `.env` bestand:
```env
ADMIN_PASSWORD=geheimwachtwoord
```

`content.json` en `pictures/` zijn als volumes gemount zodat data buiten de container blijft bij rebuilds.

---

## Project structuur

```
├── public/
│   ├── index.html       # Hoofdpagina
│   ├── admin.html       # Admin panel
│   ├── app.js           # Frontend logica + renders
│   ├── styles.css       # Alle styling
│   └── favicon.svg      # FC logo favicon
├── pictures/            # Spelerfoto's (gemount als volume)
├── content.json         # Alle bewerkbare content (gemount als volume)
├── server.js            # Express server + content API
├── Dockerfile
└── docker-compose.yml
```

---

## API

| Method | Endpoint | Beschrijving |
|---|---|---|
| `GET` | `/api/content` | Geeft volledige `content.json` terug |
| `POST` | `/api/content` | Overschrijft `content.json` — vereist `x-admin-password` header |

---

*KEEP IT COMING · AEGEE-AMSTERDAM · SEIZOEN '25/'26*
