---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb70fe04a49ec4d5c16c8b562ad093462fe82a3db9f347ee19b74271be71b860
title: Remove Records Shared Manually or via Apex Managed Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_remove_apex_manual_sharing_guests.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_remove_apex_manual_sharing_guests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 859aa3de9c718712122d5434537a55b3ddc9e36816212b59dc9bcc6f7400d416
description: With the Guest User Access Report, you can find records that were shared with guest users manually or via Apex sharing before the Winter ’21 enforcement of the guest user security policy. You can then delete the records manually or by using DataLoader.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Remove Records Shared Manually or via Apex Managed Sharing

With the Guest User Access Report, you can find records that were shared with guest users manually or via Apex sharing before the Winter ’21 enforcement of the guest user security policy. You can then delete the records manually or by using DataLoader.

Any record shared with guest users manually or via Apex sharing is potentially accessible to any user accessing the site from the internet. There is a risk of data being inadvertently shared.

This query returns any records shared with the guest user manually or via Apex sharing.

```java
SELECT Id,[ParentId],RowCause,UserOrGroupId FROM [shareObject] WHERE UserOrGroupId IN [userOrGroupIdList] AND RowCause != 'Owner' AND RowCause != 'Rule' AND RowCause != 'GuestRule'
```

- Substitute `[parentId]` with the correct field for standard object shares. For custom objects, it’s `[parentId]`.
- Substitute the `[shareObject]` with the value of the API name of the share object. For example, for the `Account` object, the share object is called `AccountShare`. For a custom object called `Custom_Object_1__c`, the share object is called `Custom_Object_1__Share`.
- Substitute the `UserOrGroupIdList` with a list of IDs for any Public Groups that the guest user is a part of, in addition to the record ID of the guest user record. Also, removing the guest user from any public groups is recommended, in which case this value can be the guest user record ID.

Delete these records manually or by using DataLoader.