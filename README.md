# bruno-auction-demo

A small **learning demo**, not a real product. It shows how to test an API with
[Bruno](https://www.usebruno.com/), on your machine and in GitHub Actions.
All users, passwords and lots are made up.

Built with Claude Code as a Bruno learning project.

## What is inside

- `src/server.ts`: a small auction API (TypeScript + Express, data in memory)
- `bruno/`: the Bruno collection, in OpenCollection YAML format
- `.github/workflows/api-tests.yml`: runs the same tests in CI

| Endpoint | What it does |
| --- | --- |
| `GET /health` | Says the server is up |
| `POST /login` | Returns a token for the demo user |
| `GET /lots/:id` | Returns a lot and its highest bid |
| `POST /lots/:id/bids` | Places a bid (needs the token) |

## Run the tests

You need Node.js 22, and port 3000 must be free.

```bash
npm ci
npm run test:api
```

This starts the server, waits for `/health`, runs the collection, then stops the
server. If any check fails, the command exits with an error.

## Open it in the Bruno app

1. Start the API with `npm start`.
2. In Bruno, click `+`, choose **Open Collection**, pick the `bruno` folder,
   select the collection found, then click **Open**.
3. Choose the **local** environment at the top right.
4. Send **Login** first. It saves the token for the other requests.
5. Send the rest in order. Restart the API before a second run, to reset the data.

## What the tests cover

| Request | Expected result |
| --- | --- |
| Login | 200 and a token |
| Read lot | 200, the seed title and a highest bid of 100 |
| Valid bid (150) | 201 and a new highest bid of 150 |
| Bid too low (150 again) | 409, and the highest bid stays 150 |
| Bid without token | 401 and an error message |

Not covered: wrong passwords, unknown lots and invalid amounts.
