---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11a7ad828a6d86e26dd3a9d103e9175ce2e05898a989569d3b65c69951ad3291
title: Link Program Member Partner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-link-program-member-partner.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-link-program-member-partner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68bf99ff67d69f6ed41c4df08a6990fb6b8b530ef4c738b0401d4ebd39c5d103
products:
  - Loyalty Management
---

# Link Program Member Partner

Link a loyalty program member with a specified partner program. Enable integration between loyalty members and partner ecosystems, allowing members to earn, redeem, and manage benefits across connected programs. This API simplifies account linkage, enhances transparency, and supports real-time synchronization between loyalty and partner systems.

## Resource


```nolang
/loyalty/programs/PROGRAM_NAME/members/MEMBERSHIP_NUMBER/partners/PARTNER_NAME/link
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v66.0/loyalty/programs/MARRIOTT_BONVOY/members/M0001/partners/AMEX/link
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "externalId": "U10001",
  "additionalAttributes": {
    "Card_Type__c": "Green Card"
  }

```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Attributes`|Object|Attributes of the member that must be saved in the linkage record.|Optional|66.0|
|`externalId`|String|External ID of the loyalty program member associated with the partner.|Optional|66.0|

## Response Body for POST

[Link Program Member Partner](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-link-program-member-partner.md)

