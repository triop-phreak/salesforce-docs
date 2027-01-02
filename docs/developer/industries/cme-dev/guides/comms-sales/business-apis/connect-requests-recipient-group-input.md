---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 382d7dd81575ec4f19af4f4e7629e43a39ced764ca5c475125b55a0875e3cc79
title: Recipient Group Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/connect-requests-recipient-group-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-recipient-group-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17a8047fe60645a7a12c270fd3268b81f5bb3f5bbd866ec355e64a2b07101627
products:
  - Industry Solutions
---

# Recipient Group Input

Input representation of the recipients required to add or remove them from a recipient group.

## JSON Example


```nolang

{
  "recipientsAction": "Add/Remove",
  "recipientsList": ["recipientId1", "recipientId2"],
  "additionalParameters": {
       "key1": "value1"
  }
}
```

## Properties

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`recipientsAction`|String|Recipient action you want to perform, such as adding or removing a recipient from a group.|Required|64.0|
|`recipientsList`|List \<String>|List of recipients that you want to add or removed from a group.|Optional|64.0|
|`additionalParameters`|Map\<String, String>|Parameter to include additional parameter.|Optional|64.0|

