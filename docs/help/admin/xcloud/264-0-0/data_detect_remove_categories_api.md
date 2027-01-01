---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b57ac09889548b9f8c2a26b12044c341dc542f88a3215e2df5b3a14f98e86d3
title: Remove Sensitive Data Categories from a Scan Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_remove_categories_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_remove_categories_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43f4828eca0e3bcbacb80c95e1baf6a84fda11d4dea875b061554cf6cf7b8c1c
description: Removes the specified sensitive data categories from a scan policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Remove Sensitive Data Categories from a Scan Policy

Removes the specified sensitive data categories from a scan policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

The request requires the IDs of the categories in the policy. Get these from [Get Scan Policy Configuration Metadata](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_policy_configuration.htm&release=264.0.0&type=5 "Returns the metadata that defines a scan policy’s configuration.").

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/{policyId}/sensitivecategories/actions/delete -H "Authorization: Bearer token"  -H "Content-Type: application/json" -d @policy.json -X POST
```

## Request Body Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">categoryIds</td><td class="slds-cell-wrap" style="vertical-align:top;">array</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">A list of the IDs of the sensitive data categories to remove from the policy</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

```
{
  "categoryIds": [
    "0DCRM0000004Cff0AE",
    "0DCRM0000004Cfg0AE"
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 SUCCESS RESPONSE BODY

```
{
  "status": "SUCCESS",
  "results": [
    { "id": "0DCRM0000004Cff0AE", "status": "SUCCESS" },
    { "id": "0DCRM0000004Cfg0AE", "status": "SUCCESS" }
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
    {
      "id": "License",
      "status": "FAILED",
      "message": "License isn't a valid sensitive data category ID."
    }
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{

	"errorCode": "REQUIRED_FIELD_MISSING", "message": "categoryIds must contain at least one value."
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