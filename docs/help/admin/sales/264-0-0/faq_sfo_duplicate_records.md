---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e176b19d192b06304e8a2dd179aed3e8f63ddc165815822e6f96f714a5bdbdc
title: Why does Salesforce for Outlook (Retiring) create duplicate records in Microsoft® Outlook®?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/faq_sfo_duplicate_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.faq_sfo_duplicate_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1256fe06466c6e523da6d9a252407e7544216277e4ab1733a18356f05ee768d2
description: If you either mark items as Private or assign them to the Outlook category Don’t Sync with Salesforce, and you sync contacts, events, and tasks from Salesforce to Outlook, Salesforce for Outlook can create duplicate records in Outlook.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Why does Salesforce for Outlook (Retiring) create duplicate records in Microsoft® Outlook®?

If you either mark items as Private or assign them to the Outlook category Don’t Sync with Salesforce, and you sync contacts, events, and tasks from Salesforce to Outlook, Salesforce for Outlook can create duplicate records in Outlook.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Duplicate records can be created if you have Salesforce items that contain the same information as the Outlook items you either marked as Private or assigned to the category _Don't Sync with Salesforce_. These items were never mapped to each other, so Salesforce for Outlook treats them separately, resulting in duplicates.

If you want to remove duplicates, it's best to remove the ones in Outlook that you either marked as Private or assigned to the Outlook category _Don't Sync with Salesforce_. Removing the duplicates in Outlook ensures that you don't delete information in Salesforce to which other users have contributed.

#### See Also

- [Syncing Between Salesforce for Outlook (Retiring) and Microsoft® Outlook®](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync.htm&release=264.0.0&type=5 "Stop duplicating your contacts, events, and tasks in Outlook and Salesforce and start syncing between the two systems with Salesforce for Outlook.")