---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 479ae5c70f0cfa3c3732bc0200e2d7cddb5ae8834841c6fb8e71110d2934cd9d
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cf3956aead51f69afcd245a18aebecd31959703c1d222085460bd75af681e2c
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the account and returns a status

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |     | Description                  |
| ------- | ------ | --- | ---------------------------- |
| **1**   | string |     | Account attributes to change |

If the passed attributes include TimeZoneID, the call uses that value to update the account time zone.

## Example

This sample code changes the FromName attribute of the account to the specified value:

```
var myAccount = Account.Init("MyCustomerKey");
var status = myAccount.Update({ "FromName" : "Demo From Name" });
```
