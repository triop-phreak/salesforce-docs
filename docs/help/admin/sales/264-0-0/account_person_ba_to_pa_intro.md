---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0da2a26b949d28a90886cfdf0361b25856a8088adb92b9708f29bdfeb52c6898
title: Convert Business Accounts to Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_person_ba_to_pa_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_person_ba_to_pa_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09bd61d9c9cbefcba3098f6f230e276b45919fa39c02e4c97125dd71a3198228
description: There's no easy way to convert business accounts to person accounts, but it can be done.
products:
  - Sales Cloud
release: "264"
---
# Convert Business Accounts to Person Accounts

There's no easy way to convert business accounts to person accounts, but it can be done.

To complete the conversion, you'll need to export a file containing the accounts and contacts to be converted, manually alter some data, and then import the it back into Salesforce. You can also convert person account to business accounts using a similar procedure.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip We strongly recommend testing your conversion in a sandbox before importing altered data into your production organization. For more information on sandboxes, visit [Sandbox Overview](https://help.salesforce.com/HTViewHelpDoc?id=platform.create_test_instance.htm&language=en_US) in the Salesforce online help.

- **[Prepare Business Accounts to Be Converted to Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_ba_to_pa_prereqs.htm&release=264.0.0&type=5)**  
    Review the required conditions to convert accounts or contacts to person accounts.
- **[Considerations for Converting Business Accounts to Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_ba_to_pa_consdierations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind before you convert business accounts to person accounts.
- **[Convert Business Accounts to Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_ba_to_pa_convert.htm&release=264.0.0&type=5)**  
    Convert business accounts and associated contacts to person accounts using data export and import tools.