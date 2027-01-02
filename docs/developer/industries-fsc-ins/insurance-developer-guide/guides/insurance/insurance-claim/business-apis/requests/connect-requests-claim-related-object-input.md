---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e967d12844abefa537eba23ab271b7b0a371f937544d9bc531584f4257517a8
title: Claim Related Object Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-claim-related-object-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-claim-related-object-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84cf239b2c533c2155b9da95e30c741d6f213b70dba22a06d811c313767c9f85
products:
  - Insurance
---

# Claim Related Object Input

Input representation for a related object on a claim.

## JSON Example


```nolang
{
      "relatedObjects": [
        {
          "relatedRecordId": "500xx000000OpQrStU",
          "relatedRecordObjName": "Police_Report__c"
        }
      ]
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`recordId`|String|ID of the related claim item record.|Optional|65.0|
|`recordObjName`|String|Object name of the related claim item record.|Optional|65.0|

