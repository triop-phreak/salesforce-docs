---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3f9f238628141f008473d066d73f61f70e82a3851acf2c8e81420bfa99753c9
title: Check Export Availability Before You Run a Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_spiff_2026_aug_18.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_spiff_2026_aug_18.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03d8d31754a8a7e394d97209cdd8d523a972485e2a6b63fd8b2e932ae22c9e35
description: Check whether Salesforce Spiff can process an export before you run it. A status indicator at the top of the Reporting tab shows whether the commission engine or reporting pipeline is actively processing data, so you know when a UI or API export is available. Hover over the info icon next to the indicator to see when the status last refreshed.
products:
  - Cross Cloud
release: "264"
---
# Check Export Availability Before You Run a Report

Check whether Salesforce Spiff can process an export before you run it. A status indicator at the top of the Reporting tab shows whether the commission engine or reporting pipeline is actively processing data, so you know when a UI or API export is available. Hover over the info icon next to the indicator to see when the status last refreshed.

**What:** Salesforce Spiff shows a status indicator at the top of the Reporting tab. This indicator tells you whether custom report and API exports are available. The indicator shows Ready when the commission engine and reporting pipeline have capacity. It shows Busy when either process is actively calculating statements or preparing report data for export.

**Where:** This change applies to Salesforce Spiff Reporting.

**Why:** Previously, Spiff didn't communicate whether an export would succeed until you started it. And, a busy commission engine or reporting pipeline can block the export without explanation. The status indicator gives you visibility up front, for both UI exports and API export requests. Now, you can time your exports around active processing instead of guessing. If you integrate with Spiff programmatically, call GET /api/v1/reports/export/readiness to check availability before you start an export, without needing to load the Reporting tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note The indicator reflects the status as of your last page load or manual refresh. It doesn't update automatically while the page is open. Hover over the info icon next to the indicator to see when the status last refreshed, and refresh your browser page to check again.