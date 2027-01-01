---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 520ec93696a7c5b1d3ead4f561fdd2ce46591fbe12bade500c6a85c5c4a02f65
title: API Permissions for Sales Emails and Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_api_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_api_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74d804b91c6a8782397e07f9c47cd1c45cee09fc04fa3d039c07cae84aa0a2b8
description: Sales Emails and Alerts requires some API permissions to function correctly. Assign a Salesforce Engage permission set and license to a user to grant these required permissions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# API Permissions for Sales Emails and Alerts

Sales Emails and Alerts requires some API permissions to function correctly. Assign a Salesforce Engage permission set and license to a user to grant these required permissions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Salesforce Engage is now known as Sales Emails and Alerts. You can expect to see the previous name in a few places until we replace it, including in the app itself.

- Prospects—Create, query, and read prospects that aren’t assigned to them. If a user has read permission on a lead or contact in Salesforce, the user can perform actions on a corresponding prospect matched by:
    - Lead or contact ID if your business unit allows multiple prospects with the same email address.
    - Email if your business unit doesn’t allow multiple prospects with the same email address.
- Email templates—View all templates marked for one-to-one emails (respects folder permissions).
- Lists—View and edit all (respects folder permissions).
- Drip Programs—View all (respects folder permissions). Drip Program names are displayed as list names in the Salesforce mobile app and Engage for Gmail.