---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81e5e203a80eaf201db1e280344bc2ef607a5471e59782b492b8d5103e8b771d
title: Considerations for Setting Up Sales Emails and Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_setup_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_setup_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 017beedf057eb1fc9042ff4d8f26c3bad624e365322c0b634b83146bb758eb2b
description: Before you set up Sales Emails and Alerts, review considerations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Setting Up Sales Emails and Alerts

Before you set up Sales Emails and Alerts, review considerations.

- Before you can set up Sales Emails and Alerts, you must have a verified Salesforce connector. For more information, see [Connecting Account Engagement and Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_salesforce_connector.htm&release=264.0.0&type=5 "To share data across systems, set up the Salesforce connector.").
- Sales Emails and Alerts isn’t supported for Salesforce sandboxes.
- Don’t add legacy Custom Permissions for Account Engagement to your Salesforce profiles.
- To load all user variable tags when using Send on Behalf Of, create Account Engagement users for all account, lead, and contact owners that are used in a from address. Then link them to their CRM username.
- A net-new prospect may appear in an alert in Sales Emails and Alerts before it syncs to a Lead or Contact record. Because it hasn't yet synced, this new prospect displays without a Salesforce cloud icon. After the prospect successfully syncs to a Lead or Contact record, subsequent activities display the Salesforce cloud icon.