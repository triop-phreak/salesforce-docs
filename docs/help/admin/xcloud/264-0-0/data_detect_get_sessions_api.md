---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53d48bb9967e1ce07d0d434ef0831df347c79c4cbd3de8b69533217c226188c6
title: Get a List of Job Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_sessions_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_sessions_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2d72712002f80946d0f772eadd285392026d4014ace4339b0822b241ad22142
description: Returns the list of all job sessions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get a List of Job Sessions

Returns the list of all job sessions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/jobsessions -H "Authorization: Bearer token"  -X GET
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "jobSessions": [
    {
      "jobSessionId": "0YYxx0000000001AAA",
      "jobSessionName": "Contact PII Scan - 2026-08-31",
      "policyId": "0XXxx0000000001AAA",
      "policyName": "Contact PII Scan",
      "scanType": "PatternMatch",
      "jobStatus": "InProgress"
    },
    {
      "jobSessionId": "0YYxx0000000002AAA",
      "jobSessionName": "Weekly Lead Scan - 2026-08-24",
      "policyId": "0XXxx0000000002AAA",
      "policyName": "Weekly Lead Scan",
      "scanType": "PatternMatch",
      "jobStatus": "Completed"
    }
  ],
  "totalCount": 2
}
```