---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8cfad32e02b113723f916b8f710daa4558e3b0b0f520e9ce08bb0c14528bb4b
title: Use Universal Links with Mobile Publisher for Experience Cloud (iOS)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_universal_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_universal_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d4856df9392e8b5d5b14c650281bdb4b388b3694abae4d7d87df49be1d7c8a3
description: Mobile Publisher for Experience Cloud supports incoming and outgoing iOS Universal Links.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Use Universal Links with Mobile Publisher for Experience Cloud (iOS)

Mobile Publisher for Experience Cloud supports incoming and outgoing iOS Universal Links.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note This feature is available only in Aura sites.

When users tap on iOS universal links, they’re taken directly to specific content in your branded Experience Cloud app.

Incoming Universal Links

Mobile Publisher for Experience Cloud supports incoming app links. App links are supported when your branded app is available for distribution.

- Incoming universal links are only supported in production Experience Cloud sites.
- Incoming universal links aren’t supported in the Publisher Playground app.
- AASA (Apple App Site Association) files are stored at `<community-url>` without `/s/`.
- After installation of your branded app, any Experience Cloud site universal link opens in the branded app.

Outgoing Universal Links

Mobile Publisher for Experience Cloud supports outgoing app links.

- Outgoing universal links are supported in all Experience Cloud sites (production, sandbox, and so on).
- Outgoing universal links are supported in the Publisher Playground app.
- When users tap on an outgoing universal link inside the Mobile Publisher-branded app on their iOS device, they’re taken to the external app. External app must also have universal links set up.

#### See Also

- [Support Universal Links (Apple)](https://developer.apple.com/library/archive/documentation/General/Conceptual/AppSearch/UniversalLinks.html)