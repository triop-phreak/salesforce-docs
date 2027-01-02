---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4163822d686e82481f96cc0cc040806533512db6f46205b33fb56972a987b83
title: Download a Lightning Experience Report as a PNG
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/downloads/analytics-api-download-example-le-report-png.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-download-example-le-report-png.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aa85c4777766ed00df02bf22293a2dcee21812bb73bf100aa6e1df60407ba93
products:
  - CRM Analytics
---

# Download a Lightning Experience Report as a PNG

Download a Lightning Experience report as a `.png` file.

Use a request on the [Analytics Download](https://developer.salesforce.com/docs/analytics/reference/download/analytics-api-download-reference-resource.md) resource to download a Lightning Experience report as a `.png` binary file.

**note:** Downloads are requested by entering the URI in a browser address bar.

## Example Usage

```nolang
<domain>/analytics/download/report/00OB0000000xxxxxxx.pdf
```

|Parameter|Description|
|---------|-----------|
|`assetType`|Required. Specifies what type of Analytics asset to download. Valid values are:<ul><li>`dashboard`</li><li>`lens`</li><li>`lightning-dashboard`</li><li>`report`</li></ul>|
|`assetId`|Required. Specifies the Analytics asset id to download.|
|`downloadType`|Required. Specifies what file type to download the Analytics asset as. Valid values are:<ul><li>`png`</li><li>`pdf`</li></ul>|

**note:** For a Lightning Experience report, the download request only works for `.png` when the report has a chart. If `.pdf` is used or the report doesn’t have a chart, the request returns an error.

## Example Response Body

The response body is binary data of the `.png` representation of the Lightning Experience report.

