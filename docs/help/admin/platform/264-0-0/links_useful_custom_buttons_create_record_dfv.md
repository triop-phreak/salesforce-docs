---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f804c2cc920694473793cf1f0803b2f793a115ab041ce1ff635f4ccd00073a0
title: "Custom Button Example: Record Create Page with Default Field Values"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/links_useful_custom_buttons_create_record_dfv.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.links_useful_custom_buttons_create_record_dfv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 254fb0d72cb3277c0aa456ba83e4960e77db627406251933d89521d1cef9aa58
description: Construct custom buttons and links that pass default field values to a record create page. This feature applies to Lightning Experience in all editions. This feature doesn’t apply to Lightning Out, Experience Builder sites, or the Salesforce mobile app.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Button Example: Record Create Page with Default Field Values

Construct custom buttons and links that pass default field values to a record create page. This feature applies to Lightning Experience in all editions. This feature doesn’t apply to Lightning Out, Experience Builder sites, or the Salesforce mobile app.

1. Define a custom button or link, and encode any field that is read from a record and contains special characters, like commas.
    
    Use this sample formula.
    
    ```
    /lightning/o/Account/new?defaultFieldValues=
        Name={!URLENCODE(Account.Name)},
        OwnerId={!Account.OwnerId},
        AccountNumber={!URLENCODE(Account.AccountNumber)},
        NumberOfEmployees=35000,
        CustomCheckbox__c={!IF(Account.SomeCheckbox__c, true, false)}
    ```
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)
    
    Important The `URLENCODE` function works only when creating custom buttons and links. You can’t use it for custom fields. The `TEXT` function is supported for custom number fields, but it returns only the numbers without any separators, like commas.
2. Add the button or link to the appropriate page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Passing the `RecordTypeId` to `defaultFieldValues` isn’t yet supported. The `recordTypeId` influences routing behavior, layout assignment, and page assignment, so you can see unexpected results if you try to use it.