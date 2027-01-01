---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d389a47bc186eefba4add50486b7934f549899409f752894957a26e75e3f108
title: Retrieve Data Detect Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_policy_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_policy_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2124310c1069083e6ebc0b0cd34428aa2986fffe18c738163c4ac111e2366125
description: Returns the list of existing policies with their details.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Retrieve Data Detect Policies

Returns the list of existing policies with their details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies -H "Authorization: Bearer token"  -X GET
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
    "policies": [
        {
            "id": "1Doxx0000004C92",
            "isScheduled": false,
            "name": "Data Privacy Policy",
            "description": "Policy for detecting sensitive data",
            "scanType": "PatternMatch"
        }
    ],
    "totalCount": 1
}

```