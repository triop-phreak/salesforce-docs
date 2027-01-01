---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83c15286e367e65a31e33d573e5a59ce07f3b0eeea32fc54056d3f74a9df5c3c
title: Get Findings of a Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_field_findings_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_field_findings_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ea8df73558ba62309a9e6d9cfbe56eb4307cabdc5b3b867855b55fa636a8f52
description: Returns the sensitive data findings of a specified field scanned in a job session.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Findings of a Field

Returns the sensitive data findings of a specified field scanned in a job session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/jobsession/{jobSessionId}/scanresults/violations/objects/{objectApiName}/fields/{fieldName} -H "Authorization: Bearer token"  -X GET
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "objectName": "Contact",
  "fieldName": "Email",
  "violationsCount": 30,
  "totalRecords": 1000,
  "piiRecords": 30,
  "violationCountsByNamedEntityType": { "EMAIL": 30 },
  "dataSensitivityList": ["Confidential"],
  "complianceCategoryList": ["PII", "GDPR"],
  "fieldUsageList": ["Active"],
  "dataOwnerName": "OrgFarm EPIC"
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{
	"errorCode": "INVALID_API_INPUT", "message": "The field name in the URL is invalid."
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
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No results exist for field Contact.Fax in this job session."
}
```