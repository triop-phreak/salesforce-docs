---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b712e18094c6c9a3a545e38a6644619946a78d3d98949128b69f631e6b1a31b5
title: Get Findings of an Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_object_findings_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_object_findings_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3ab78f59e07ad61310681e265f86981dd3efa6fb3d0bc7b04d59c949c00f879
description: Returns the sensitive data findings of a specified object scanned in a job session.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Findings of an Object

Returns the sensitive data findings of a specified object scanned in a job session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/jobsession/{jobSessionId}/scanresults/violations/objects/{objectApiName} -H "Authorization: Bearer token"  -X GET
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "objectName": "Contact",
  "violationsCount": 50,
  "totalRecords": 1000,
  "piiRecords": 41,
  "violationCountsByNamedEntityType": { "EMAIL": 35, "PHONE_NUMBER": 15 }
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "INSUFFICIENT_ACCESS", "message": "You do not have access to DataDetect."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No results exist for object Opportunity in this job session."
}
```