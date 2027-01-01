---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a033feb678d91f36b7dc6c3bcd30773acba2457fb491b5617a8106521ab27fd9
title: Create a Recurring Data Detect Scan Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_recurring_policy_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_recurring_policy_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d4a15b4d148e13ad0fc25d0df07023d426a9641c1d84add0401d71df1887cf5
description: Creates a recurring Data Detect scan policy that runs automatically on a defined schedule.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create a Recurring Data Detect Scan Policy

Creates a recurring Data Detect scan policy that runs automatically on a defined schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/create-scheduled -H "Authorization: Bearer token"  -H "Content-Type: application/json" -d @policy.json -X POST
```

## Request Body Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">name</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">A unique name to identify the policy</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">description</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">optional</td><td class="slds-cell-wrap" style="vertical-align:top;">A description of what the policy scans for</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">scanType</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">Identifies the data the policy scans. Currently only supports org data (<code>PatternMatch</code>)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">frequency</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">How often the scan runs. Options are: <code>Weekly</code>, <code>Monthly</code>, <code>Yearly</code></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">interval</td><td class="slds-cell-wrap" style="vertical-align:top;">integer</td><td class="slds-cell-wrap" style="vertical-align:top;">optional</td><td class="slds-cell-wrap" style="vertical-align:top;">How often the scan runs (for example, every <code>3</code> weeks). The default value is <code>1</code>. Values greater than <code>1</code> are rejected when the frequency is <code>Yearly</code></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">daysOfWeek</td><td class="slds-cell-wrap" style="vertical-align:top;">array</td><td class="slds-cell-wrap" style="vertical-align:top;">required if frequency is <code>Weekly</code> or <code>weekOfMonth</code> is entered</td><td class="slds-cell-wrap" style="vertical-align:top;">What days of the week the scan runs (for example,<code> Sunday</code>). At least one day must be selected</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">weekOfMonth</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required if frequency is <code>Monthly</code> and <code>dayOfMonth</code> isn’t entered</td><td class="slds-cell-wrap" style="vertical-align:top;">What week of the month the scan runs (<code>First</code>, <code>Second</code>, <code>Third</code>, <code>Fourth</code>, <code>Last</code>). If entered, <code>daysOfWeek</code> is required, with a single value</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">dayOfMonth</td><td class="slds-cell-wrap" style="vertical-align:top;">integer</td><td class="slds-cell-wrap" style="vertical-align:top;">required if frequency is <code>Monthly</code> and<code> weekOfMonth </code>isn’t entered or frequency is <code>Yearly</code></td><td class="slds-cell-wrap" style="vertical-align:top;">What day of the month the scan runs. Use <code>-1</code> to run the scan on the last day of the month.Valid range is <code>1</code>-<code>31</code> or <code>-1</code></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">month</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required if frequency is <code>Yearly</code></td><td class="slds-cell-wrap" style="vertical-align:top;">What month of the year the scan runs (for example, <code>June</code>)</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

```

{
	"name": "Customer PII policy",
	"description": "Detect emails and phone numbers on Contact",
	"scanType": "PatternMatch",
	"frequency": "Weekly",
	"daysOfWeek": ["Monday"]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
	"policyId": "0DDRM0000004Cff0AE",
	"scheduleId": "0DSRM0000004Cff0AE",
	"status": "SUCCESS"
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{

	"errorCode": "INVALID_API_INPUT", "message": "interval must be 1 when frequency is Yearly."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "INSUFFICIENT_ACCESS", "message": "You do not have access to DataDetect."
}
```