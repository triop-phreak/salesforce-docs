---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef69ae6da07e193fd53e9d33086f2e706f08c48a5a106bb346a8d2b540f1ae99
title: E-signature Notification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/docgen/connect-resources-esign-notification-settings.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-esign-notification-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e63943d9fc11b4655dadbbdcef32b0713523e48032d1d86e77f6d2b2071a3b91
products:
  - Salesforce Contracts
---

# E-signature Notification

Get e-signature notification settings.

## Resource


```nolang
/connect/e-sign/notification-settings
```

## Available Version

56.0

## HTTP Methods

GET

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/e-sign/notification-settings?sourceObjectId=<sourceObjectId>
```

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`sourceObjectId`|String|Object ID of the document.|Required|56.0|

## Response Body for GET

[Notification Setting Response](https://developer.salesforce.com/docs/revenue/responses/connect-responses-notification-setting-respons.md)

