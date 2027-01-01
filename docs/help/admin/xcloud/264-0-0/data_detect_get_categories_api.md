---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d749dca3e85fb180bfe74ac25cc5e2945e6afeec918c596950ecd28cfbdc80f
title: Get Available Sensitive Data Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_categories_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_categories_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e287d5eb141887024cf1e31cd53399b14d24955a9976ee3e0a5428f803b49fd
description: Returns a list of sensitive data categories that can be scanned for by Data Detect.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Available Sensitive Data Categories

Returns a list of sensitive data categories that can be scanned for by Data Detect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/sensitivecategories -H "Authorization: Bearer token"  -X GET
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "categories": [
    "Email Address",
    "Phone Number",
    "Social Security Number"
  ],
  "totalCount": 3
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "FUNCTIONALITY_NOT_ENABLED", "message": "DataDetect headless API is not enabled for this org."
}
```