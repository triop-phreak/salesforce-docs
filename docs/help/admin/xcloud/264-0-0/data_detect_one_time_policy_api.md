---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d97bd51b824f9dc4c03c03d6b4568f04fa02f9a22bf2831b87ed88cf324446ad
title: Create a One-Time Data Detect Scan Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_one_time_policy_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_one_time_policy_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3b9ae276dfb8f28bf39ffa0d6208b550b72de362c17d3a03ef78152430590b2
description: Creates a one-time Data Detect scan policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create a One-Time Data Detect Scan Policy

Creates a one-time Data Detect scan policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/create -H "Authorization: Bearer token"  -H "Content-Type: application/json" -d @policy.json -X POST
```

## Request Body Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">name</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">A unique name to identify the policy</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">description</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">optional</td><td class="slds-cell-wrap" style="vertical-align:top;">A description of what the policy scans for</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">scanType</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">Identifies whether the policy scans org data (<code>PatternMatch</code>) or Data 360 DLOs (<code>DCPatternMatch</code>)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">startTime</td><td class="slds-cell-wrap" style="vertical-align:top;">string (datetime)</td><td class="slds-cell-wrap" style="vertical-align:top;">required if scanType is <code>PatternMatch</code>. Unsupported if scanType is <code>DCPatternMatch</code></td><td class="slds-cell-wrap" style="vertical-align:top;">Start time of a custom date range. Scans records whose SystemModstamp falls between this time and <code>endTime</code></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">endTime</td><td class="slds-cell-wrap" style="vertical-align:top;">string (datetime)</td><td class="slds-cell-wrap" style="vertical-align:top;">required if scanType is <code>PatternMatch</code>. Unsupported if scanType is <code>DCPatternMatch</code></td><td class="slds-cell-wrap" style="vertical-align:top;">End time of a custom date range. Scans records whose SystemModstamp falls between the <code>startTime</code> and this time</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

```

{
	"name": "Customer PII policy",
	"description": "Detect emails and phone numbers on Contact",
	"scanType": "DCPatternMatch"
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
	"policyId": "1Doxx0000004C92",
	"status": "SUCCESS"
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{
	"errorCode": "MISSING_ARGUMENT", "message": "Required field 'name' is missing." 
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 401 RESPONSE BODY

```
{
	"errorCode": "INVALID_SESSION_ID", "message": "Session expired or invalid."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "INSUFFICIENT_ACCESS", "message": "You do not have access to DataDetect."
}
```