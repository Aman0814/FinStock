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
