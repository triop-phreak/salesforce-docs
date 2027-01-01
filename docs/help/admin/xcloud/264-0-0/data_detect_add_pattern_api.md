---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b0e39c8a513a206c303bf01a939ce939dcd6d0398e62139984e85b23e5a5af2
title: Add a Custom Pattern to a Scan Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_add_pattern_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_add_pattern_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe5776efa8d5839bc5e2cf8b134943e17f1ba8dd53967087198e76ac5d1a67ac
description: Adds a custom regular expression (regex) pattern to a scan policy. Policies are limited to 10 patterns.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add a Custom Pattern to a Scan Policy

Adds a custom regular expression (regex) pattern to a scan policy. Policies are limited to 10 patterns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/{policyId}/custompatterns -H "Authorization: Bearer token"  -H "Content-Type: application/json" -d @policy.json -X POST
```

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

	"errorCode": "INVALID_API_INPUT", "message": "Backreferences and lookahead/lookbehind aren't supported. Rewrite the regular expression without them."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "FUNCTIONALITY_NOT_ENABLED", "message": "The DataDetect API is not enabled for your org."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No policy exists for the supplied id."
}
```