# Boreal Field Apps

Home page linking the crew's field apps. Add it to a phone's home screen for one icon.

## Which apps show
The list lives in `apps.json`. Each app has a `"ready"` line:
- `"ready": true` shows it on the hub.
- `"ready": false` keeps it off the hub.

To add an app later, change its `false` to `true` and save. Cloudflare publishes the change by itself a minute or two later.
To check the hidden ones, open the hub with `?all` on the end of the address (they show greyed out as "Not ready").

If you add a brand new app with its own icon, put the icon in `icons/`, add it to `OWN` in `sw.js`, and bump `CACHE` (e.g. `hub-v9`).

## Where it is published
Cloudflare (Workers & Pages, Worker `boreal-hub`) builds this repo on every push to `main`. Settings are in `wrangler.jsonc`.
- Live address: borealpd.com
- Second address for trying changes: hub-test.borealpd.com

## The old address
borealelinepd.github.io (GitHub Pages) still serves this same page. There it shows a note that the hub
moved to borealpd.com, and it also lists apps marked `"oldHub": true` (Trailer Supplies, which crews still
use from the old icon). Remove `"oldHub": true` once no one needs it there.

| App | Address | Repo |
| --- | --- | --- |
| BHA Builder | bha.borealpd.com | bha-builder |
| Issue Reports | issues.borealpd.com | issue-reports |
| Maintenance | maintenance.borealpd.com (Worker maintenance; also answers maintenance-test.borealpd.com) | maintenance |
| Line Records | lines.borealpd.com (Worker line-records; also answers lines-test.borealpd.com, same records) | line-records |
| Equipment Certs | certs.borealpd.com (GitHub Pages; address is etched on labels, keep it) | pd-certs |
| Trailer Supplies | trailers.borealpd.com (Worker trailer-supplies, branch cloudflare; test copy trailers-test.borealpd.com). The old hub's tile opens the old address (`"oldUrl"`), where Move my list carries a crew's list across | trailer-supplies |
| Safety (PJHA, Hazard ID, Safe Start) | pjha.borealpd.com (Worker pjha) | pjha |
| Crew Schedule | crew.borealpd.com (Worker crew-test, which also answers crew-test.borealpd.com) | crew |
| BHA QC | qc.borealpd.com (Worker bha-qc) | bha-qc |
| White Board | whiteboard.borealpd.com (Worker whiteboard, branch cloudflare). The old address (borealelinepd.github.io/whiteboard) only shows a "moved" page since Dec 23 2026 | Whiteboard |
| XO Notes | whiteboard.borealpd.com/notes.html (a page of White Board; shows each person only the jobs they may see) | Whiteboard |
| QC Review | whiteboard.borealpd.com/qc.html (a page of White Board) | Whiteboard |
| Runs | borealpd.com/runs.html (a page of the hub, managers and supervisors only: `"managers": true` in apps.json). Runs per month and year from signed-off BHA QCs, read from api.borealpd.com/runs/totals (Run Totals table in the BHA QC base, counted nightly by the Airtable automation "Count signed-off QCs") | this repo, boreal-api |

## Sign-in (live Dec 19 2026)
- `signin/` is the one sign-in page for every borealpd.com app. Apps send people here with `?back=<their address>`.
- `boreal-signin.js` (version 1.1) is the piece each app includes. The same file goes in every app repo.
- Passwords and who may sign in are handled by api.borealpd.com (repo boreal-api, `/auth/...`); access = App access ticked in the Employees table.
- The sign-in only runs on borealpd.com addresses, so the old hub at borealelinepd.github.io stays open.
- Branch `signin-test` is the test copy at test.borealpd.com (Worker `boreal-hub-test`).

## Notifications (Dec 21 2026)
- The first time a signed-in person opens the hub, a "Turn on notifications" box shows. One tap brings up the phone's Allow prompt (phones only allow that after a tap). "Not now" hides it for 7 days.
- iPhone: notifications only work once Boreal Apps is on the home screen and opened from there, so on iPhone Safari the box says to add it first.
- `sw.js` shows the notifications and opens the page each one points to (e.g. a PJHA signing page). The server side is api.borealpd.com `/push/...` (repo boreal-api).
