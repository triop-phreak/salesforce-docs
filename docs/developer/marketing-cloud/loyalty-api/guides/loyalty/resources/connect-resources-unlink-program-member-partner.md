---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf36b25e06a554d3d5928414c4f52b0a268a80606de33cbeb50740447020a811
title: Unlink Program Member Partner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-unlink-program-member-partner.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-unlink-program-member-partner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a0c54d94c2499a8369dbd035aaca1961fa83473a7fec7fea3b036c672c9d2e1
products:
  - Loyalty Management
---

# Unlink Program Member Partner

Unlinks an existing association between a loyalty program member and a partner program. The API securely removes the linkage and updates related records to ensure data consistency across loyalty and partner systems.

## Resource


```nolang
/loyalty/programs/PROGRAM_NAME/members/MEMBERSHIP_NUMBER/partners/PARTNER_NAME/unlink
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v66.0/loyalty/programs/MARRIOTT_BONVOY/members/M0001/partners/AMEX/unlink
```

**note:** A record is uniquely identified by membershipNumber and partnerName. If either isn’t provided, the API returns an error requesting additional filter criteria.

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

Sample request to unlink the program member and partner.


```nolang
{
  "linkNumber": "00000029",
  "externalId": "U10001",
  "unlinkReasonType": "USER_REQUEST",
  "comments": "Member requested to unlink the partner account."
}

```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`comments`|String|Description for the unlink reason.|Optional|66.0|
|`externalId`|String|Partner membership number of the loyalty program member.|Optional|66.0|
|`linkNumber`|String|Unique identifier for the program member and partner linkage.|Optional|66.0|
|`unlinkReasonType`|String|Reason to unlink a loyalty program member and a partner.|Optional|66.0|

## Response Body for POST

[Unlink Program Member Partner](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-unlink-program-member-partner.md)

