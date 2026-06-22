# Dev Kumar - Full-Stack AI Product Engineering Portfolio

A dark, responsive portfolio built around production AI application engineering: taking AI-assisted prototypes through integration, security, delivery, and operations.

## Highlights

- Custom generated hero artwork depicting an intelligent commerce and service platform
- Animated system telemetry, rotating production signals, reveal transitions, and impact counters
- Full-stack AI architecture diagram from interface through observability
- Complete work history with every resume bullet included
- Fifteen project cards with source links and supplied live demos
- Publication, research source, and certificate links
- Responsive desktop and mobile layouts
- Reduced-motion support and semantic HTML

## Role Research

The presentation is informed by the role's production path and the business context around it:

- AI-assisted front-end prototypes extended into production React and Next.js systems
- Supabase/PostgreSQL, Snowflake, Salesforce, REST, and GraphQL integration
- Enterprise identity with Entra ID, OAuth 2.0, and RBAC
- Kong API management, Dynatrace observability, and supply-chain controls
- Harness delivery to Vercel, GCP, Kubernetes, Cloud Run, and Azure
- Connected digital journeys spanning discovery, inventory, purchasing, service, and membership

Research sources:

- [AI Engineer role description](https://jobs.insightglobal.com/find_a_job/illinois/job-519638/)
- [Camping World and Good Sam digital buying context](https://investor.campingworld.com/press-releases/press-release-details/2025/Good-Sam-and-Good-Sam-Financial-Services-Announces-Expanded-Partnership-With-Octane/default.aspx)
- [Camping World 2025 results and customer ecosystem](https://investor.campingworld.com/press-releases/press-release-details/2026/Camping-World-Holdings-Inc--Reports-Fourth-Quarter-2025-Results/default.aspx)

## Run Locally

Open `index.html` directly in a browser, or serve the directory with any static file server.

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

```text
.
|-- .github/workflows/pages.yml
|-- assets/ai-commerce-platform-hero.png
|-- .nojekyll
|-- index.html
|-- script.js
`-- styles.css
```

## Deployment

GitHub Actions publishes the static site to GitHub Pages on every push to `main`.
