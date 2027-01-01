---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc9cebe97fe0f334f95904a7b5e12ec40e69593b798410f4643ba59844cda051
title: Scan a Data Detect Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_post_scan_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_post_scan_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8352cc2cfe50e60a98aa56d178d01deb6b685557225e0884a9aa768975801d68
description: Starts a Data Detect scan for the specified policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Scan a Data Detect Policy

Starts a Data Detect scan for the specified policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example JSON Request Body

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies -H "Authorization: Bearer token" -H "Content-Type: application/json" -d @policy.json -X POST
```

## Request Body Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">policyId</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">The ID of the scan policy to run</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

```
JSON request body policy.json file
{
     "policyId": "1Doxx0000004C92"
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{ "jobSessionId": "1EExx0000004C92" }
```