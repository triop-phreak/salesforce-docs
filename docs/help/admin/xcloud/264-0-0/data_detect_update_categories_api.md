---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 315ce37920e27e03ccc35df41bb2fa36f52f39c6d0addf86d8c0c069b775aeb4
title: Update Sensitive Data Categories in a Scan Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_update_categories_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_update_categories_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3323017853ac225f918bacb27fed7fff6e921c4ff2410df46ce3506e3788ce6
description: Replaces a scan policy’s sensitive data categories with the specified list.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Update Sensitive Data Categories in a Scan Policy

Replaces a scan policy’s sensitive data categories with the specified list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

The categories sent in the request must match how they are gotten from [Get Available Sensitive Data Categories](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_categories_api.htm&release=264.0.0&type=5 "Returns a list of sensitive data categories that can be scanned for by Data Detect.").

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/{policyId}/sensitivecategories -H "Authorization: Bearer token"  -H "Content-Type: application/json" -d @policy.json -X PUT
```

## Request Body Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">categories</td><td class="slds-cell-wrap" style="vertical-align:top;">array</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">A list of categories to add to the policy. The names of the sensitive data categories. Must be an exact match. For example, <code>Email Address</code></td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

```
{
  "categories": [
    "Email Address",
    "Driver's License"
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 SUCCESS RESPONSE BODY

```
{
  "status": "SUCCESS",
  "results": [
    { "id": "0DCRM0000004Cfh0AE", "status": "SUCCESS" },
    { "id": "0DCRM0000004Cfi0AE", "status": "SUCCESS" }
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 PARTIAL\_SUCCESS RESPONSE BODY

```
{
  "status": "PARTIAL_SUCCESS",
  "results": [
    { "id": "0DCRM0000004Cff0AE", "status": "SUCCESS" },
    { "id": "Not A Real Category", "status": "FAILED",
      "message": "Not A Real Category isn't a recognized sensitive data category." }
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{

	"errorCode": "REQUIRED_FIELD_MISSING", "message": "categories must contain at least one value."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "FUNCTIONALITY_NOT_ENABLED", "message": "DataDetect headless API is not enabled for this org."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No policy exists for the supplied id."
}
```