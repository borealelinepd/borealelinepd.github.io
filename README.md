# Boreal Field Apps

Home page linking the crew's field apps. Add it to a phone's home screen for one icon.

## Which apps show
The list lives in `apps.json`. Each app has a `"ready"` line:
- `"ready": true` shows it on the hub.
- `"ready": false` keeps it off the hub.

To add an app later, change its `false` to `true` and save. Cloudflare publishes the change by itself a minute or two later.
To check the hidden ones, open the hub with `?all` on the end of the address (they show greyed out as "Not ready").

If you add a brand new app with its own icon, put the icon in `icons/`, add it to `OWN` in `sw.js`, and bump `CACHE` (e.g. `hub-v7`).

## Where it is published
Cloudflare (Workers & Pages, Worker `boreal-hub`) builds this repo on every push. Settings are in `wrangler.jsonc`.
- Test address: hub-test.borealpd.com (Worker production branch set to `cloudflare` on Dec 17)
- Live address after the switch: borealpd.com

| App | Address | Repo |
| --- | --- | --- |
| BHA Builder | bha.borealpd.com | bha-builder |
| Issue Reports | issues.borealpd.com | issue-reports |
