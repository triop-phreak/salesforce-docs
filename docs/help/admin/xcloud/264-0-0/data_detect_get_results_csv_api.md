---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b24f3d87846a763751458caf89f48f5f5546e5c762d2f5b801349807c6da429c
title: Get Results CSV Download URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_results_csv_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_results_csv_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2ce0b9ca480eff0f58506d9b22ecb01e19ebc03b837bd6be0135bc1a10cf9f3
description: Returns the URL of the downloadable results .csv file. Returns 200 if the file is ready to download, or 503 while it’s still generating.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Results CSV Download URL

Returns the URL of the downloadable results .csv file. Returns 200 if the file is ready to download, or 503 while it’s still generating.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

The file doesn't include sensitive values. Call [Generate Results CSV](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_generate_results_api.htm&release=264.0.0&type=5 "Starts generating the downloadable results .csv file for a completed scan job session. The file doesn't include sensitive values. Generation is asynchronous and only started if no CSV has been requested for the session.") to start generating the file and then follow its results.

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/jobsession/{jobSessionId}/scanresults/csvurl -H "Authorization: Bearer token"  -X GET
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 CsvUploadSuccess RESPONSE BODY

```
{
  "status": "CsvUploadSuccess",
  "downloadUrl": "/services/data/v68.0/sobjects/ContentVersion/068RM0000004Cff/VersionData",
  "message": "Your CSV is ready to download."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 CsvNoPiiData RESPONSE BODY

```
{
  "status": "CsvNoPiiData",
  "downloadUrl": "",
  "message": "No sensitive data was detected, so there is no CSV to download."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 CsvUploadFailed RESPONSE BODY

```
{
  "status": "CsvUploadFailed",
  "downloadUrl": "",
  "message": "We couldn't generate the CSV. Use a SOQL query to retrieve the scan results instead."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{
	"errorCode": "FUNCTIONALITY_NOT_ENABLED", "message": "DataDetect is not enabled for this organization."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "ENTITY_IS_DELETED", "message": "An object scanned in this job session has been deleted."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 503 RESPONSE BODY

```
{
	"errorCode": "FUNCTIONALITY_TEMPORARILY_UNAVAILABLE", "message": "We are preparing your CSV now. Check again shortly."
}
```