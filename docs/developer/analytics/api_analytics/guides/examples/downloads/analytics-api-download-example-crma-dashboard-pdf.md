---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14b09d9569d284d2e41737ef774ae938bcf515a69205e9008dd97e9054d9b283
title: Download a CRM Analytics Dashboard as a PDF
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/downloads/analytics-api-download-example-crma-dashboard-pdf.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-download-example-crma-dashboard-pdf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5c9e8649eb1d1351365096700c257cfe118ac2f9e3e785773cbd355ae9ebb5f
products:
  - CRM Analytics
---

# Download a CRM Analytics Dashboard as a PDF

Download a CRM Analytics dashboard as a PDF.

Use a request on the [Analytics Download](https://developer.salesforce.com/docs/analytics/reference/download/analytics-api-download-reference-resource.md) resource to download a CRM Analytics dashboard as a `.pdf` binary file.

**note:** Downloads are requested by entering the URI in a browser address bar.

## Standard Example Usage

```nolang
<domain>/analytics/download/dashboard/0FKB0000000xxxxxxx.pdf
```

|Parameter|Description|
|---------|-----------|
|`assetType`|Required. Specifies what type of Analytics asset to download. Valid values are:<ul><li>`dashboard`</li><li>`lens`</li><li>`lightning-dashboard`</li><li>`report`</li></ul>|
|`assetId`|Required. Specifies the Analytics asset id to download.|
|`downloadType`|Required. Specifies what file type to download the Analytics asset as. Valid values are:<ul><li>`png`</li><li>`pdf`</li></ul>|

## Query Parameter Example Usage

Download a specific page and saved view of a CRM Analytics dashboard.

```nolang
<domain>/analytics/download/dashboard/0FKB0000000xxxxxxx.pdf?savedViewId=0Svxx&pageId=page1
```

Download a CRM Analytics dashboard to print on legal-sized paper.

```nolang
<domain>/analytics/download/dashboard/0FKB0000000xxxxxxx.pdf?pageSize=LEGAL
```

Download a CRM Analytics dashboard without the tabular widget data.

```nolang
<domain>/analytics/download/dashboard/0FKB0000000xxxxxxx.pdf?includeData=false
```

|Parameter|Description|
|---------|-----------|
|`includeData`|Optional. Indicates whether to include that tabular widget data (`true`) or not(`false`).|
|`pageId`|Optional. Specifies the Id for a dashboard page to download.|
|`pageSize`|Optional. Specifies page size to download. Valid values are:<ul><li>`A3`</li><li>`A4`</li><li>`LEGAL`</li><li>`LETTER`</li></ul>|
|`savedviewId`|Optional. Specifies the Id for a dashboard saved view to download.|

## Example Response Body

The response body is binary data of the `.pdf` representation of the CRM Analytics dashboard.

