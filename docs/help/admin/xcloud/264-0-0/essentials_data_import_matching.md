---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72add1e92077a1cafa226f6199daeea51b1df410f86cf27ada18104db7f7424b
title: Match Your Information to Salesforce Fields in Data Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/essentials_data_import_matching.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.essentials_data_import_matching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca3af35ce8895c097f37604944e9dcfef80a9a0f119e6607cb0befa828bff26e
description: Matching your information to Salesforce fields helps you make sure that all the details you need get to the right place. When you match your information to fields in Salesforce, you’re telling us where to put your data during the import.
products:
  - Cross Cloud
release: "264"
---
# Match Your Information to Salesforce Fields in Data Import

Matching your information to Salesforce fields helps you make sure that all the details you need get to the right place. When you match your information to fields in Salesforce, you’re telling us where to put your data during the import.

It’s easier to correct your .csv file than it is to update individual Salesforce records later on. We recommend naming the columns in your .csv file to match fields in Salesforce before you start your import, so your data ends up in the right place. You can also match your information to Salesforce fields during the import process.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-essentials-264-0-0-production-enus/f9b97e2b-6d09-4132-976f-7358e2a80593/images/icon_tip.png)

Tip If you need help, you can contact our support coaches directly by logging a case.

Get the names for the object you’re importing (lead, contact, account, opportunity, or campaign member) and use them in your .csv file.

1. Go to **Setup** | **Object Manager**.
2. Click the name of the object you want to import.
3. Click **Fields & Relationships**.
4. Save the names from the Field Label column.
5. In your .csv file, change the column names to match the names you saved from Salesforce.

During the import process, we try to match your data to Salesforce fields for you. You can review what we matched and make changes after you upload your .csv file. And don’t worry—we let you know if we’re missing something important or if there’s data that doesn’t have a place to go.