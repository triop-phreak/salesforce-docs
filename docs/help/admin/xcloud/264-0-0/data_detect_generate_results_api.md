---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 912f552718021cd66fa2113eb3a7abb9c97a1ba3b48bc166cc51b04050c8b58f
title: Generate Results CSV
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_generate_results_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_generate_results_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df674cda5964ea4992179438598f0ed02e328d6168160223bd20d9d95d5a2896
description: Starts generating the downloadable results .csv file for a completed scan job session. The file doesn't include sensitive values. Generation is asynchronous and only started if no CSV has been requested for the session.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Generate Results CSV

Starts generating the downloadable results .csv file for a completed scan job session. The file doesn't include sensitive values. Generation is asynchronous and only started if no CSV has been requested for the session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

If the file has already started generating or was generated, call [Get Results CSV Download URL](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_results_csv_api.htm&release=264.0.0&type=5 "Returns the URL of the downloadable results .csv file. Returns 200 if the file is ready to download, or 503 while it’s still generating.") to check its status. The CSV is ready to download when its status returns `CsvUploadSuccess`.

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/jobsession/{jobSessionId}/scanresults/csv/actions/generate -H "Authorization: Bearer token"  -X POST
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "status": "CsvUploadInProgress", "downloadUrl": "", "message": "We are preparing your CSV now. Check again shortly."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{
	"errorCode": "INVALID_API_INPUT", "message": "The results of this scan aren’t quite ready yet. To see complete results, wait for the scan to complete."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No job session matches the provided ID. Verify the job session ID and try again."
}
```