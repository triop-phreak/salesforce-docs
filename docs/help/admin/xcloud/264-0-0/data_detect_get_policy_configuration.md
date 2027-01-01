---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3048fc65bdfcd861fefee6a1b7313c04f9d0821d8b452630ee603a0621f85b3d
title: Get Scan Policy Configuration Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_policy_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_policy_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca33fe507b6efede9c18e3c6c784f3bf7a1f364ba777cd0eb402dd7f7f53c596
description: Returns the metadata that defines a scan policy’s configuration.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Scan Policy Configuration Metadata

Returns the metadata that defines a scan policy’s configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/{policyId}/metadata -H "Authorization: Bearer token"  -X GET
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 SUCCESS RESPONSE BODY

```
{
  "policyId": "0DDRM0000004Cff0AE",
  "status": "SUCCESS",
  "name": "Customer PII policy",
  "description": "Detect emails and phone numbers on Contact",
  "scanType": "PatternMatch",
  "isScheduled": false,
  "policyObjects": [
    {
      "id": "0DORM0000004Cff0AE",
      "name": "Contact",
      "objectReference": "Contact",
      "fields": [
        { "id": "0DFRM0000004Cff0AE", "name": "Email", "fieldName": "Email" }
      ]
    }
  ],
  "sensitiveCategories": [
    { "id": "0DCRM0000004Cff0AE", "dataCategory": "EMAIL" }
  ],
  "scanCriteria": [],
  "customPatterns": [],
  "keywordDictionaries": [
    {
      "id": "0DKRM0000004Cff0AE",
      "name": "Blocked terms",
      "fileName": "blocked-terms.csv",
      "expressionCount": 128,
      "isCaseSensitive": false
    }
  ],
  "facetErrors": []
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 PARTIAL\_SUCCESS RESPONSE BODY

```
{
  "policyId": "0DDRM0000004Cff0AE",
  "status": "PARTIAL_SUCCESS",
  "name": "Customer PII policy",
  "description": "Detect emails and phone numbers on Contact",
  "scanType": "DCPatternMatch",
  "isScheduled": false,
  "policyObjects": [],
  "sensitiveCategories": [ { "id": "0DCRM0000004Cff0AE", "dataCategory": "EMAIL" } ],
  "scanCriteria": [],
  "customPatterns": [],
  "keywordDictionaries": [],
  "facetErrors": [
    { "facet": "objects", "errorCode": "NO_DATA_360_ACCESS",
      "message": "This policy contains Data 360 Data Lake Objects (DLOs). To view these objects, ask your Salesforce admin to enable permissions for the Data 360 product." }
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{
	"errorCode": "FUNCTIONALITY_NOT_ENABLED", "message": "The DataDetect API is not enabled for your org."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "INSUFFICIENT_ACCESS", "message": "You do not have access to the DataDetect API."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No policy exists for the supplied ID."
}
```