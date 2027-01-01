---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1538a1e23f6e872f096e1b29caadc444921f40d9f2492efaeb5fbab9439d2fd6
title: Update a Custom Pattern in a Scan Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_update_pattern_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_update_pattern_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d966fb94ce523f24469b1e08fd521eb7c25ebaa7c9d99a2f49db00d25536652
description: Replaces a custom pattern in a scan policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Update a Custom Pattern in a Scan Policy

Replaces a custom pattern in a scan policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/{policyId}/custompatterns/{patternId} -H "Authorization: Bearer token"  -H "Content-Type: application/json" -d @policy.json -X PUT
```

## Path Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">policyId</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">ID of the scan policy that contains the custom pattern</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">patternId</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">ID of the custom pattern to update. The pattern must belong to the policy specified in <code>policyId</code>. If the pattern doesn't exist or belongs to a different policy, the request returns 400</td></tr></tbody></table>

## Request Body Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">expressionName</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">A unique name to identify the custom pattern. The name can be up to 256 characters, may only contain <code>A</code>-<code>Z</code> <code>a</code>-<code>z</code> <code>0</code>-<code>9</code> <code>_</code> <code>-</code> and spaces</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">expression</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">The syntax of the regex. The expression can be up to 255 characters. Backreferences and lookaround aren’t supported</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

```
{
  "expressionName": "US SSN",
  "expression": "\\d{3}-\\d{2}-\\d{4}"
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "id": "0DERM0000004Cff0AE",
  "status": "SUCCESS"
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{

	"errorCode": "INVALID_ID_FIELD", "message": "The custom-pattern id in the URL is missing or malformed."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{

	"errorCode": "FUNCTIONALITY_NOT_ENABLED", "message": "The DataDetect headless API is not enabled for this org."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{

	"errorCode": "RESOURCE_NOT_FOUND", "message": "No policy exists for the supplied id."
}
```