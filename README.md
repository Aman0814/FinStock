# Finshark

## Run with Docker

Copy `.env.example` to `.env` and set `SA_PASSWORD` to a strong SQL Server SA
password. Keep `.env` private and do not commit it. Start the app with:

```env
SA_PASSWORD=YourStrong!Passw0rd
SQL_PORT=1433
```

```sh
docker compose up --build
```

Compose starts SQL Server with a persistent data volume and waits for it to be
healthy before starting the backend. In Docker's Development environment, the
backend applies pending migrations at startup.

## Deploy from GitHub to Render

The root `render.yaml` Blueprint creates a Docker-based .NET API and a static
React frontend. Both services deploy automatically when you push to the linked
GitHub branch. The API uses an externally hosted Microsoft SQL Server; Render's
managed databases are PostgreSQL and are not compatible with this backend.

1. Push this repository to GitHub.
2. In Render, choose **New → Blueprint**, connect this repository, and apply the
   `render.yaml` configuration.
3. When prompted, set `ConnectionStrings__DefaultConnection` to the connection
   string for your externally hosted SQL Server. It must be reachable from
   Render and use SQL authentication; a local SQL Server or `host.docker.internal`
   will not work.
4. Set `JWT__SigningKey` to a private random value at least 64 bytes long. Keep
   it secret and do not commit it. The Blueprint also prompts for `FMPKey` and
   `SECUserAgent`; set these if you use the corresponding stock-data providers.
5. Wait for the API and frontend to deploy. The API applies pending EF Core
   migrations at startup. The frontend gets the API host from the Blueprint and
   uses HTTPS for Render's service URL.

The Blueprint uses Render's free plans, which may spin down when idle. The first
request after an idle period can take longer. The database is external and must
be provisioned separately.
