---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f000f67ebd1784205b65d70a49d02b8e97e8637af30401d6ef1685d134fdcd8
title: Create and Set the RetainProductAttribJSON Custom Setting for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_and_set_the_retainproductattribjson_custom_setting_for_vlocity_insurance_and_vlocity_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_and_set_the_retainproductattribjson_custom_setting_for_vlocity_insurance_and_vlocity_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74fd82371fad7a392b6af77cbee46f2c065bff340588d71b292f9bcad35cba71
description: Most insurance companies use lots of attributes as part of insurance products. Unless you're planning a special setup that will not use attributes much, or you're already using information saved by JSONAttribute __c, create a custom setting called RetainProductAttribJSON and set it to false. This keeps JSONAttribute__c from saving attributes and speeds up your users' experience.
products:
  - Insurance
release: "264"
---
# Create and Set the RetainProductAttribJSON Custom Setting for Insurance

Most insurance companies use lots of attributes as part of insurance products. Unless you're planning a special setup that will not use attributes much, or you're already using information saved by `JSONAttribute` `__c`, create a custom setting called `RetainProductAttribJSON` and set it to `false`. This keeps `JSONAttribute__c` from saving attributes and speeds up your users' experience.

1. From **Setup**, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Click **Manage** next to **CPQ Configuration Setup**.
4. Click **New**.
5. In **Name**, enter RetainProductAttribJSON.
6. In **Setup Value**, enter:
    
    - false: If you don't use `JSONAttribute``__c` records, choose false to keep Vlocity from saving and rendering unnecessary data.
    - true: Only if you use `JSONAttribute``__c` records.
7. Click **Save**.