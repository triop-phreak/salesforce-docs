---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d23abd899b4742c0d8a60e41890e1868627c0961ecf160be28af8084beea9a86
title: "Tableau Next Data Apps: Limitations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_apps_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 853977cc7cd7f7f6e4a2dfdbd74e4c51050c79fae71143a853f82cb4838f1c87
description: Keep these limitations in mind when creating, publishing, and sharing Tableau Next Data Apps.
products:
  - Tableau Next
release: "264"
---
# Tableau Next Data Apps: Limitations

Keep these limitations in mind when creating, publishing, and sharing Tableau Next Data Apps.

- You can create Tableau Next Data Apps using only Salesforce objects, semantic data models (SDMs), data lake objects (DLOs), and data model objects (DMOs) in the default data space.
- Tableau Next Data Apps aren’t supported in [Exploratory orgs](https://help.salesforce.com/s/articleView?language=en_US&id=analytics.tua_admin_personal_prod_org.htm&type=5).
- You can’t trigger actions configured in a semantic data model from a Tableau Next Data App.
- You can deploy Tableau Next Data Apps from a sandbox org to a production org only through Metadata API. Using data kits isn’t supported.
- You can’t embed Tableau Next Data Apps in Experience Cloud sites or third-party sites.
- Tableau Next Data Apps aren't supported on Salesforce first-party (1P) instances.
- You can upload CSV files up to 1 MB each when building a Tableau Next Data App.
- The maximum size of a Tableau Next Data App is 5 MB.