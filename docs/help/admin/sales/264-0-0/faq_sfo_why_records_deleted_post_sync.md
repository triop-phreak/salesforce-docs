---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb2bb9e8af02563d847b6a77fef07483c02d70661169e88fc2313a16e8939695
title: Why does Salesforce for Outlook (Retiring) delete my Outlook records after I sync?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/faq_sfo_why_records_deleted_post_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.faq_sfo_why_records_deleted_post_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e56bcae059042bf8f79bae72bc393dd8de9e2750cff1d3da561284cce3ca49d9
description: Salesforce for Outlook automatically syncs records you own, as well as records to which you have read/write access.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Why does Salesforce for Outlook (Retiring) delete my Outlook records after I sync?

Salesforce for Outlook automatically syncs records you own, as well as records to which you have read/write access.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

These records are:

- Associated with accounts you own
- Associated with accounts of which you are an account team member
- Owned by members of your sync profile’s groups

If you try to sync a record from Outlook to Salesforce that doesn’t fit in these categories, the sync process attempts to delete that record from Outlook during a later sync. To avoid deletion of these records, assign them to the Outlook category _Don’t Sync with Salesforce_.

#### See Also

- [Syncing Between Salesforce for Outlook (Retiring) and Microsoft® Outlook®](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync.htm&release=264.0.0&type=5 "Stop duplicating your contacts, events, and tasks in Outlook and Salesforce and start syncing between the two systems with Salesforce for Outlook.")