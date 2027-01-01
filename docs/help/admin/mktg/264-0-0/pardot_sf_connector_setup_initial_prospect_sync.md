---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8420ff6e9295a9c11325397cc5f4ad7db158fba73c4ddcbdf3552c5824a09fe8
title: Trigger the Initial Prospect Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_initial_prospect_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_initial_prospect_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d24ff9a83e26dee3d9cfb2cf0e6ebca9edd1013e68238d534ef66c0e9aea532
description: After you’ve connected Salesforce and Account Engagement, import existing leads and contacts into Account Engagement. The connector doesn’t automatically create prospects from existing Salesforce leads and contacts. After import, Account Engagement syncs the prospect record with the existing Salesforce lead or contact record. Future updates to records in either system then sync automatically.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Trigger the Initial Prospect Sync

After you’ve connected Salesforce and Account Engagement, import existing leads and contacts into Account Engagement. The connector doesn’t automatically create prospects from existing Salesforce leads and contacts. After import, Account Engagement syncs the prospect record with the existing Salesforce lead or contact record. Future updates to records in either system then sync automatically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If your business unit allows multiple prospects with the same email address, you must import by CRM ID to match leads and contacts with prospects. If you don’t import by CRM ID, prospects imported by email address create duplicate leads or contacts in Salesforce. New Account Engagement business units allow multiple prospects with the same email address by default.

#### See Also

- [Import Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospects_import.htm&release=264.0.0&type=5 "To create or mass update prospects in Account Engagement, upload a CSV file with prospect data.")