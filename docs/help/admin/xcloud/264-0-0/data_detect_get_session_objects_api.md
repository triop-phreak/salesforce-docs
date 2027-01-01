---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d277c1aaa5533a4111d1ef0e8deff4029db4aec6657b5f1d350b648a0c5b0e34
title: Get Objects and Fields of a Job Session
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_session_objects_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_session_objects_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e0df7c7f4a32ad40431b66af02921be1ac6fc3d9ff25a70e6b74476834272e5
description: Returns the scanned objects and fields of a job session.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Objects and Fields of a Job Session

Returns the scanned objects and fields of a job session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/jobsession/{jobSessionId}/scanresults/entities -H "Authorization: Bearer token"  -X GET
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "entities": [
    {
      "jobObjectSessionId": "0DKRM0000004Cff0AE",
      "objectApiName": "Contact",
      "fields": ["Email", "Phone", "Description"]
    },
    {
      "jobObjectSessionId": "0DKRM0000004Cfg0AE",
      "objectApiName": "Lead",
      "fields": ["Email"]
    }
  ]
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{
	"errorCode": "FUNCTIONALITY_NOT_ENABLED", "message": "The DataDetect results API is not enabled for your org."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "INSUFFICIENT_ACCESS", "message": "You do not have access to one or more objects scanned in this job session."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No job session exists for the supplied ID."
}
```