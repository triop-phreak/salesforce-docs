---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f812d7d795831600dc82f3f3fe86afc505ff73f78bebf8bef86de9aec3e87c44
title: Should I sync Outlook or use import wizards to upload my data into Salesforce?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_import_general_should_i_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_import_general_should_i_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4253e49f4ecba544e974579af819b76865270f87c727a769fe38b4ea4be2a68b
description: Use this information to determine how to upload data into Salesforce.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Should I sync Outlook or use import wizards to upload my data into Salesforce?

Use this information to determine how to upload data into Salesforce.

- To upload accounts and contacts for multiple users at the same time, use the Data Import Wizard and select **Accounts and Contacts**.
- To upload your contacts from any application other than Microsoft Outlook, use the Data Import Wizard and select **Accounts and Contacts**.
- To keep your Outlook contacts, accounts, and calendar events up to date with Salesforce, use Lightning Sync or Salesforce for Outlook to initially sync and update your data.
- To upload custom objects, leads, person accounts, campaign members, and solutions, use the Data Import Wizard and select the appropriate object to import those kinds of records into Salesforce. You can’t sync those records using Lightning Sync or Salesforce for Outlook.
- To upload business accounts and contacts for multiple users at the same time, use the Data Import Wizard and select **Accounts and Contacts**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note When you import person accounts, the following limitations apply.

- You can’t upload person accounts with Salesforce for Outlook.
- You can sync contacts in Outlook to person accounts in Salesforce only if the person accounts exist. Syncing doesn’t convert Outlook contacts to person accounts in Salesforce.

For more information about importing person accounts, see [https://help.salesforce.com/s/articleView?id=xcloud.data\_import\_wizard.htm&type=5&language=en\_US](https://help.salesforce.com/s/articleView?id=xcloud.data_import_wizard.htm&type=5&language=en_US).