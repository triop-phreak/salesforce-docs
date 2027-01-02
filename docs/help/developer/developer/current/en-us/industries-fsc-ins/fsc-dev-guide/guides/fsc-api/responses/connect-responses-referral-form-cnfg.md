---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac682c43c299688ca339c70b662d51a220693f20199874ec19631dd713a53e41
title: Referral Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 185af9751c4817855c650de6481e5ef9279dcdb13e17884161bb023bb2382ae4
products:
  - Financial Services
---

# Referral Response

Output representation of the details after a referral is created or updated through Context Service.

## JSON Example


```nolang
{
  "objectIds": {
    "PartyProfile": "0lM5g000000ABcDEAA",
    "Account": "0015g00000XyZ12AAB",
    "Contact": "0035g00000LmN34AAF"
  },
  "partyProfileId": "0lM5g000000ABcDEAA",
  "referralId": "0Ref5g000000GHiJKAA",
  "statusCode": 200,
  "success": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`objectIds`|Map\<String, String>|Map of object names to the Salesforce IDs of the corresponding records that are created or updated during the referral process. This map includes only secondary objects, such as `PartyProfile`, `Account`, and `Contact`. The ID of the primary Referral record is returned separately in `referralId`.|Big, 67.0|67.0|
|`partyProfileId`|String|ID of the party profile record that's created.|Big, 67.0|67.0|
|`referralId`|String|ID of the referral record that's created or updated.|Big, 67.0|67.0|
|`statusCode`|Integer|HTTP status code that the API returns for the request.|Big, 67.0|67.0|
|`success`|Boolean|Indicates whether the referral record is created or updated successfully (`true`) or not (`false`).|Big, 67.0|67.0|

