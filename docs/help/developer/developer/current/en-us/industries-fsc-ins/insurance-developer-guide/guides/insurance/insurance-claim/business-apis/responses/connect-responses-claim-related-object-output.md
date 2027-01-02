---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 046d2bc2f202d321acf1058181d21bcf1e194e1dd97be1d4ee1cc2372210711b
title: Claim Related Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-claim-related-object-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-claim-related-object-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e4b3dca07394bd6ed079122ea029ae60305640a941c97efbca023ecd107041d
products:
  - Insurance
---

# Claim Related Object

Output representation for a related object on a claim.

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

|Name|Type|Description|Filter Group and Version|Available Version|
|----|----|-----------|------------------------|-----------------|
|`related​RecordId`|String|ID of the related claim item record.|Big, 65.0|65.0|
|`relatedRecord​ObjName`|String|Object name of the related claim item record.|Big, 65.0|65.0|

