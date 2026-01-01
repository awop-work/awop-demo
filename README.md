# AWOP Demo Application

This fixture is a small Next.js application with a local SQLite database managed by Prisma. It uses synthetic Project, Member, and Repository Map Version 0 data.

After the reset helper creates this repository, install the pinned packages and initialize the workspace-local database:

```sh
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run db:check-analysis
npm run dev
```

The checked-in `.env` points Prisma at `../demo.db`, which is inside the disposable workspace and is removed by the parent reset command. Never replace it with a shared or production database URL. The demo Project's automatic commit, automatic push, and draft pull request settings are all enabled in the synthetic fixture.
