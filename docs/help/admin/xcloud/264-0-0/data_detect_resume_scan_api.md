---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8647e3bb1a4b307d00767842701641230692e558af37824580732e288b94851
title: Resume a Scan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_resume_scan_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_resume_scan_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c710b7dcf33b6630edf42e21d4e112ca7373caff248a36c54f04f07e6972afe
description: Resumes the specified scan.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Resume a Scan

Resumes the specified scan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/jobsession/resumescan -H "Authorization: Bearer token"  -H "Content-Type: application/json" -d @policy.json -X POST
```

## Request Body Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">jobSessionId</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">ID of the job session of the scan to resume</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

```

{
     "jobSessionId": "0YYxx0000000001AAA"
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "resumed": true
}
```