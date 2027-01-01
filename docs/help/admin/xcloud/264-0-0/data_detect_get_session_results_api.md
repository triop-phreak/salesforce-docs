---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a00aa76dc91223757d58c35d09978b34632dfb787fab8f68a64373096d9dcf67
title: Get Job Session Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_session_results_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_session_results_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8585bb3342114c355abced556c59c62748facf7dd38d158cd427ce1725c78956
description: Returns the aggregated results of a job session.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Job Session Results

Returns the aggregated results of a job session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/jobsession/{jobSessionId}/scanresults/metrics -H "Authorization: Bearer token"  -X GET
```

## Query Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">criteriaFilter</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">optional</td><td class="slds-cell-wrap" style="vertical-align:top;">Limits the returned metrics to one enabled criteria bucket: <code>SDC</code>, <code>KEYWORD</code>, or <code>REGEX</code>. Case insensitive</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "totalObjects": 2,
  "totalCompletedObjects": 2,
  "totalObjectFields": 12,
  "totalCompletedObjectFields": 12,
  "totalViolationDetected": 70,
  "totalRecords": 1500,
  "totalCompletedRecords": 1500,
  "totalFailedRecords": 0,
  "recordsNotYetScanned": null,
  "piiRecords": 61,
  "totalFailedObjects": 0,
  "violationByType": { "EMAIL": 55, "PHONE_NUMBER": 15 },
  "violationByObject": { "Contact": 50, "Lead": 20 }
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{
	"errorCode": "FUNCTIONALITY_NOT_ENABLED", "message": "The DataDetect results API is not enabled for your org."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "INSUFFICIENT_ACCESS", "message": "You do not have access to one or more objects scanned in this job session."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No job session exists for the supplied ID."
}
```