---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b7f2bcc2b5776482dc013d65894fd325a633d6f814989f77345fb33afafed71
title: Get Job Session Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_session_metadata_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_session_metadata_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17bf11ee4a65bf67dc0f04d9e2aa72b5990f3e3bacca453c37d99f83f76960f6
description: Returns the metadata that defines a job session.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Job Session Metadata

Returns the metadata that defines a job session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/jobsession/{jobSessionId}/metadata -H "Authorization: Bearer token"  -X GET
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "jobSessionId": "0DJRM0000004Cff0AE",
  "jobSessionName": "JS-0000000001",
  "policyId": "0DDRM0000004Cff0AE",
  "policyName": "Customer PII policy",
  "scanType": "PatternMatch",
  "jobStatus": "InProgress",
  "sessionStartTime": "2026-08-31T10:15:00.000Z",
  "sessionEndTime": null,
  "runByUser": "005RM0000012ABCQAZ",
  "stoppedBy": null,
  "scheduleId": null,
  "isResumable": false,
  "createdDate": "2026-08-31T10:14:55.000Z",
  "objectProgress": [
    {
      "jobObjectSessionId": "0DKRM0000004Cff0AE",
      "objectSessionName": "OS-0000000001",
      "objectApiName": "Contact",
      "jobStatus": "Completed",
      "sessionStartTime": "2026-08-31T10:15:05.000Z",
      "sessionEndTime": "2026-08-31T10:17:30.000Z",
      "scannedRecordsCount": 1500,
      "numberOfAttempts": 1,
      "lastScannedRecord": "003RM000000ABCDQAZ"
    },
    {
      "jobObjectSessionId": "0DKRM0000004Cfg0AE",
      "objectSessionName": "OS-0000000002",
      "objectApiName": "Lead",
      "jobStatus": "InProgress",
      "sessionStartTime": "2026-08-31T10:17:31.000Z",
      "sessionEndTime": null,
      "scannedRecordsCount": 420,
      "numberOfAttempts": 1,
      "lastScannedRecord": "00QRM000000WXYZQAZ"
    }
  ],
  "facetErrors": []
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "FUNCTIONALITY_NOT_ENABLED", "message": "The DataDetect job session API is not enabled for your org."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No job session exists for the supplied ID."
}
```