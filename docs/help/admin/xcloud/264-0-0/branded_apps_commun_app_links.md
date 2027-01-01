---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97264a82f3184f78339cb018d2b38b20c197f34f5e2d5ff713a899cfb3e67520
title: Use App Links with Mobile Publisher for Experience Cloud (Android)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_app_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_app_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c14ae6e372ea641f1b2edebef7cf5aaa6c87d4f43ee9b79bfb59ed99c947ce1
description: Mobile Publisher for Experience Cloud supports incoming and outgoing Android App Links.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Use App Links with Mobile Publisher for Experience Cloud (Android)

Mobile Publisher for Experience Cloud supports incoming and outgoing Android App Links.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

When users tap on Android app links, they’re taken directly to specific content in your branded Experience Cloud sites.

Incoming App Links

Mobile Publisher for Experience Cloud supports incoming app links. App links are supported when your branded app is available for distribution.

- Incoming app links are only supported in production Experience Cloud sites.
- Incoming app links aren’t supported in the Publisher Playground app.
- Asset app link files are stored at `<community-url>` without `/s/`.
- After installation of your branded app, any Experience Cloud site link opens in the branded app.

Outgoing App Links

Mobile Publisher for Experience Cloud supports outgoing app links.

- Outgoing app links are supported in all Experience Cloud sites (production, sandbox, and so on).
- Outgoing app links are supported in the Publisher Playground app.
- When users tap on an outgoing app link inside the Mobile Publisher-branded app on their Android device, they’re taken to the external app. External app must also have app links set up.

#### See Also

- [Handling Android App Links (Android)](https://developer.android.com/training/app-links)