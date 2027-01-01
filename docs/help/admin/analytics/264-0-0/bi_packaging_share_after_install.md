---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 118edfcb40cab64ae3c00ac5d20e6844daa22046944ff7ba315e8259341746e8
title: Share a CRM Analytics App After Package Installation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_packaging_share_after_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_share_after_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 169a04513b8b9f7ecdb81400120b5502bfebbaa515aab84675da93a04a3f0eca
description: When you install a managed or unlocked package that contains a CRM Analytics app, package installation doesn’t apply the sharing that the publisher defined for the app. After you install the package, share the app with the users and groups that need access.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Share a CRM Analytics App After Package Installation

When you install a managed or unlocked package that contains a CRM Analytics app, package installation doesn’t apply the sharing that the publisher defined for the app. After you install the package, share the app with the users and groups that need access.

When you install a managed or unlocked package, the `shares` entries in the `WaveApplication` metadata aren’t applied. Only the user who installs the package has access to the app. This behavior prevents publisher-defined sharing from exposing data in your org before an admin reviews it.

Deploying the same app with Metadata API behaves differently. Metadata API deployment applies the `shares` entries. For details, see the `WaveApplication` reference in the [Metadata API Developer Guide](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-waveapplication.html).

To share the installed app:

1. Open **Analytics Studio**.
2. Open the sharing settings for the installed app.
3. Share the app with the approved users and groups, and set the access level for each.
4. Sign in as a user who isn’t an admin, and verify that the user can open the app.

The approved users and groups can open the installed app.