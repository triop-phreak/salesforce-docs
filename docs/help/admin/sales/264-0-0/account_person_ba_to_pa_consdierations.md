---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4801e8650a6d5c696702f6fbe506dcf68477255df9d6497d421123df5e3ebb1a
title: Considerations for Converting Business Accounts to Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_person_ba_to_pa_consdierations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_person_ba_to_pa_consdierations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1332fa420cb446766583d6ac3c997beeab20cf8aa17c210cd14234d778580bef
description: Keep these considerations in mind before you convert business accounts to person accounts.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Converting Business Accounts to Person Accounts

Keep these considerations in mind before you convert business accounts to person accounts.

- After a business account is converted to a person account, it can’t be associated with any contacts.
- To prevent duplicate or conflicting data in the person account, some original data is deleted from some account or contact fields during conversion.
    - Account Name on the Account.
    - Phone, Fax, Description, Created By info, Last Modified info, and Last Activity on the Contact.To retain the data in these fields, create a custom field for each original field you want to retain. Then, map the original field to the custom field during the import part of the conversion process. To make the data visible on the person account, add the custom fields to the Person Account page layout.
- When you convert a portal-enabled business account to a person account, portal users associated with the business account are deactived and can’t be reactivated again.
- You can use version 8.0 or later of the API to separate person accounts into individual business account and business contact records.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip We strongly recommend testing your conversion in a sandbox before importing altered data into your production organization. For more information on sandboxes, visit [Sandbox Overview](https://help.salesforce.com/HTViewHelpDoc?id=create_test_instance.htm&language=en_US) in Salesforce Help.