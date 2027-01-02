---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6f227327558be3869c7dd5fb0d571af686470690f73322b0da561b09aa4b703
title: Claim Financial Reserve Limit (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-edit-claim-fincl-reserve-limit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-edit-claim-fincl-reserve-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e6ce0528269d947844442e89c5a1fb95e2b549cb61aa9929a02068073c94611
products:
  - Insurance
---

# Claim Financial Reserve Limit (PATCH)

Edit a claim reserve limit record. You can’t change the effective start or end date after the reserve limit record has consumption details. You can’t deactivate a reserve limit with existing consumption. The reserve amount can’t be less than the amount already consumed.

## Resource

`{claimFinclReserveLimitId}` is a placeholder.


```nolang
/connect/insurance/claims/reserve-limits/{claimFinclReserveLimitId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/reserve-limits/2l1xx0000000001AAA
```

## Available Version

68.0

## HTTP Methods

PATCH

## Path Parameter for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimFinclReserve​LimitId`|String|ID of the claim reserve limit record to update.|Required|68.0|

## Request Body for PATCH


[Edit Claim Financial Reserve Limit Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-edit-claim-fincl-reserve-limit-input.md)

## Response Body for PATCH

[Edit Claim Financial Reserve Limit](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-edit-claim-fincl-reserve-limit.md)

