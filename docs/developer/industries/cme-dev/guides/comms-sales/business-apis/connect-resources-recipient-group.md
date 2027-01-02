---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b16ec72976f967dfe0230c73ea9f8f1a386af32047e07a1856a41f6b3326ff7
title: Recipient Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/connect-resources-recipient-group.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-recipient-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c50c9395c5a562db36af7c097f19581940102f1ca83af21dcbb015b6fc2c3824
products:
  - Industry Solutions
---

# Recipient Group

Update a recipient group by adding or removing recipients who are associated with offers or products that share the same configuration.

## Resource


```nolang
/connect/comms-sales/recipient-group/RECIPIENT_GROUP_ID/recipients
```

Where `RECIPIENT_GROUP_ID` is a variable.

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/comms-sales/recipient-group/{recipientGroupId}/recipients
```

Where, `YOUR_INSTANCE` and `{recipientGroupId}` are variables.

## Available Version

64.0

## HTTP Methods

PATCH

## Request Body for PATCH

### JSON Example


```nolang

{
  "recipientsAction": "Add/Remove",
  "recipientsList": ["recipientId1", "recipientId2"],
  "additionalParameters": {
       "key1": "value1"
  }
}
```

### Properties

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`recipientsAction`|String|Recipient action you want to perform, such as adding or removing a recipient from a group.|Required|64.0|
|`recipientsList`|List \<String>|List of recipients that you want to add or removed from a group.|Optional|64.0|
|`additionalParameters`|Map\<String, String>|Parameter to include additional parameter.|Optional|64.0|

## Response Body for PATCH

[Updating Recipient Group Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-update-recipient-group-output.md)

