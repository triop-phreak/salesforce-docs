---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16fe6f8d302e6dd3409fae99f83c836892d00d26050e8494f6fd13b6a30d4638
title: Reassign Records Owned by Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_reassign_historical_data_owned_by_guests.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_reassign_historical_data_owned_by_guests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 853d058580291603202b794e072e30a3dd6b0dc35b15a676082c03f3c5b6d456
description: After the enforcement of the security policies introduced in Winter ’21, any record created by guest users is assigned to a default internal owner. However, guest users still own records they created before Winter ’21.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Reassign Records Owned by Guest Users

After the enforcement of the security policies introduced in Winter ’21, any record created by guest users is assigned to a default internal owner. However, guest users still own records they created before Winter ’21.

A site guest user in an org is one user record, and all guest users are assigned to that user record. Essentially, anyone on the internet is considered a guest user when it comes to accessing a Salesforce site. That means that anyone on the internet is also an owner of any records in the org that the site guest user owns.

To fix the ownership, query the records with tools like listviews or Data Loader. For each public site, filter on the record owner field (ID or name) equaling the guest site user. You can find the guest site user name by looking at the Assigned Users in each guest user profile. You can also use listviews or reports to filter object records by the owner field.

When you have the guest user’s records, reassign ownership of the records to an authenticated user. You can do this manually in the UI on a record-by-record basis. But if you have a large quantity of records, use Dataloader to mass-update the records.

This SOQL query finds account records owned by the guest user. Replace Account with the object you’re querying.

```java
SELECT Id, OwnerId FROM Account WHERE OwnerId = '[GuestUserRecordId]' 
```