# LongIslandEVs

[![X Follow](https://img.shields.io/twitter/follow/LongIslandEVs?style=social)](https://x.com/LongIslandEVs)

**Promoting Electric Vehicle Adoption on Long Island and Metro New York**

LongIslandEVs is a community-focused initiative dedicated to sharing electric vehicle (EV) news, ownership experiences, charging infrastructure updates, and practical insights for residents of Long Island and the greater Metro New York area. Closely aligned with the [Drive Electric Long Island](https://driveelectriclongisland.org/) coalition, this project supports advocacy, education, and outreach to accelerate EV adoption, improve air quality, reduce greenhouse gas emissions, lower transportation costs, and enhance grid resilience.

## Mission
- Provide timely, location-specific information on EV charging stations, incentives, policies, and local events.
- Connect EV owners, enthusiasts, prospective buyers, and stakeholders across Nassau and Suffolk Counties.
- Foster community discussions and collaborations to advance sustainable transportation.

## Social Media & Community Presence
Central hub: [linktr.ee/LongIslandEVs](https://linktr.ee/LongIslandEVs)

Connect with the community across these platforms:

- **X (Twitter)**: [@LongIslandEVs](https://x.com/LongIslandEVs) – Real-time updates, news, and discussions (366+ followers)
- **Instagram**: [@longislandevs](https://www.instagram.com/longislandevs/) – Visual content, events, and promotions
- **Facebook**: [Long Island EVs](https://www.facebook.com/LongIslandEVs) – Community engagement and local updates (Ronkonkoma, NY-based)
- **Discord**: [Long Island EV Community](long-island-ev-discord.md) – (WIP) server for charging tips, ride-and-drives, policy talks, and meetups. Looking for mods/contributors!

- **Drive Electric Long Island (Affiliated Coalition)**:
  - Website: [driveelectriclongisland.org](https://driveelectriclongisland.org/)
  - Facebook: [Drive Electric Long Island](https://www.facebook.com/DriveElectricLongIsland)
  - YouTube: [@driveelectriclongisland](https://www.youtube.com/@driveelectriclongisland)
  - LinkedIn: [Drive Electric Long Island Coalition](https://www.linkedin.com/company/drive-electric-long-island-coalition)

## Featured Media
- Podcast appearance: [Electrify Podcast – Drive Electric LI and LongIslandEVs](https://open.spotify.com/episode/3HBKSv9lUSF3Q4vp5lKkYR) (Live from Electrify Expo, New York)

## Website
Astro microsite (GitHub Pages project site): [jacob-kraniak.github.io/LongIslandEVs](https://jacob-kraniak.github.io/LongIslandEVs/)

```bash
npm install
npm run dev    # materializes images, then local preview
npm run build  # materializes images, then writes dist/
```

Site source lives under `src/`; YAML copy is in `src/data/`. Image binaries are stored as base64 under `assets-b64/` and written into `public/` by `npm run materialize-assets` (runs automatically before `dev`/`build`). The Pages deploy workflow is `.github/workflows/pages.yml` (requires **Settings → Pages → Build and deployment → GitHub Actions**).

## Repository Contents
This repository holds the public LI-EVs site plus tooling and docs:

- Astro microsite (`src/`, `public/`)
- `AFDC_to_RSS_Discord.py` — AFDC → RSS/Discord helper
- `EV-charging-API.md`, `long-island-ev-discord.md` — notes

Planned content expansions still include charging maps, incentive summaries, event recaps, and ownership tips.

Contributions, issues, and pull requests are welcome—particularly for data updates, documentation improvements, or new resources.

## Getting Involved
- Join the Discord server for real-time conversations.
- Follow on X or Instagram for the latest updates.
- Explore the Drive Electric Long Island website for broader incentives, education, and partner information.

Thank you for your interest in sustainable transportation on Long Island.

*Last updated: February 2026*
