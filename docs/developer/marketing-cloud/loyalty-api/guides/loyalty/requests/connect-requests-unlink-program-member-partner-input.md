---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 625c5dad054d0e80a12d335e1bfbcd332e71c05d1b385f525ba731ab364f8042
title: Unlink Program Member Partner Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-unlink-program-member-partner-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-unlink-program-member-partner-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74fb097af7f4f7c3dfdb050bb123d4a12977e925aecd15d23549b12f863bd8d9
products:
  - Loyalty Management
---

# Unlink Program Member Partner Input

Input details to unlink a program member and partner.

## JSON example

Sample request to unlink the program member and partner.


```nolang
{
  "linkNumber": "00000029",
  "externalId": "U10001",
  "unlinkReasonType": "USER_REQUEST",
  "comments": "Member requested to unlink the partner account."
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`comments`|String|Description for the unlink reason.|Optional|66.0|
|`externalId`|String|Partner membership number of the loyalty program member.|Optional|66.0|
|`linkNumber`|String|Unique identifier for the program member and partner linkage.|Optional|66.0|
|`unlinkReasonType`|String|Reason to unlink a loyalty program member and a partner.|Optional|66.0|

