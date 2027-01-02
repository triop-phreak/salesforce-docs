---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcddee41253942b7899d245ee5998135addb6410c8d5b3d7ea5bc224343c1683
title: Sync Sustainability Carbon Credit Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/responses/connect-responses-sync-sustainability-carbon-credit.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-responses-sync-sustainability-carbon-credit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aa3c9ae0980aa9acc0a2e8468147a3934b05bb74141f8617d464ea126ed94ab
products:
  - Net Zero
---

# Sync Sustainability Carbon Credit Output

Output representation for the sync sustainability carbon credit trigger.

## JSON Example


```nolang
{
   "message": "", //In case of error
   "code": "", // In case of error
   "syncSustainabilityCarbonCreditErrors": { /// Make it a generic error and consolidate all validation errors in one pass
        "enumMappingErrors":[
        {
            "entityName": "",
            "errorMessage", ""
            "externalIdentifier": "",
            "fieldName": ""
        }, {...}, {...}
        ],
        "requiredFieldErrors":[
        {
            "entityName": "",
            "errorMessage", ""
            "externalIdentifier": "",
            "fieldName": ""
        }, {...}, {...},
        "validationRuleErrors":[
        {
            "entityName": "",
            "errorMessage", ""
            "externalIdentifier": "",
            "fieldName": ""
        }, {...}, {...}
        ],
   }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|Integer|The error code returned in case of failure to sync sustainability carbon credits.|Small, 57.0|57.0|
|`message`|String|Provides information about the reason for failure.|Small, 57.0|57.0|
|`syncSustainabilityCarbonCreditErrors`|[Sync Sustainability Carbon Credit Error](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-responses-sync-sustainability-carbon-credit-error.md)|Error messages to troubleshoot the sync request failure.|Small, 57.0|57.0|

