---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3860abae469495ad14b0c163f21344c78b4be4b2b070ace1c4e95ecd695ff16a
title: Add Objects to a Scan Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_add_objects_to_policy_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_add_objects_to_policy_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f411d735e5744117ef6005bc94c66f48987c0db6311ed1a525d79231f774835
description: Adds objects to an existing scan policy. Returns 400 if a scan is scheduled or running, if no object could be added, or if the policy’s object limit is reached.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add Objects to a Scan Policy

Adds objects to an existing scan policy. Returns 400 if a scan is scheduled or running, if no object could be added, or if the policy’s object limit is reached.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/{policyId}/objects -H "Authorization: Bearer token"  -H "Content-Type: application/json" -d @policy.json -X POST
```

## Request Body Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">objects</td><td class="slds-cell-wrap" style="vertical-align:top;">array</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">An array of objects to add to the policy</td></tr></tbody></table>

## Object Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">objectApiName</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">API name of the object to add to the policy. For example, <code>Contact</code></td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

```
{
  "objects": [
    { "objectApiName": "Contact" },
    { "objectApiName": "Lead" }
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 SUCCESS RESPONSE BODY

```
{
  "status": "SUCCESS",
  "results": [
    { "id": "Contact", "status": "SUCCESS" },
    { "id": "Lead", "status": "SUCCESS" }
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 PARTIAL\_SUCCESS RESPONSE BODY

```
{
  "status": "PARTIAL_SUCCESS",
  "results": [
    { "id": "Contact", "status": "SUCCESS" },
    { "id": "Lead", "status": "FAILED",
      "message": "This object Lead contains no fields of the supported data types and cannot be scanned." }
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{

	"errorCode": "INVALID_API_INPUT", "message": "You cannot change this policy's objects while a scan is scheduled or running."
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
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No policy exists for the supplied id."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 500 RESPONSE BODY

```
{
	"UNKNOWN_EXCEPTION", "message": "An unexpected error occurred while adding objects to the policy."
}
```