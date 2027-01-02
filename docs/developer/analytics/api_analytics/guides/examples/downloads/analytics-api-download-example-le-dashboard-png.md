---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23ee97b8066d62dccdcef4b247af1c39a790f8919e10af0325aeaf3363fa6332
title: Download a Lightning Experience Dashboard as a PNG
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/downloads/analytics-api-download-example-le-dashboard-png.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-download-example-le-dashboard-png.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de8f0e2e99a7d7e2b89a5ace4d92446eaf10217b56f38bcffc3a135b4040465b
products:
  - CRM Analytics
---

# Download a Lightning Experience Dashboard as a PNG

Download a Lightning Experience dashboard as an image.

Use a request on the [Analytics Download](https://developer.salesforce.com/docs/analytics/reference/download/analytics-api-download-reference-resource.md) resource to download a Lightning Experience dashboard as a `.png` binary file.

**note:** Downloads are requested by entering the URI in a browser address bar.

## Example Usage

```nolang
<domain>/analytics/download/lightning-dashboard/01ZB0000000xxxxxxx.png
```

|Parameter|Description|
|---------|-----------|
|`assetType`|Required. Specifies what type of Analytics asset to download. Valid values are:<ul><li>`dashboard`</li><li>`lens`</li><li>`lightning-dashboard`</li><li>`report`</li></ul>|
|`assetId`|Required. Specifies the Analytics asset id to download.|
|`downloadType`|Required. Specifies what file type to download the Analytics asset as. Valid values are:<ul><li>`png`</li><li>`pdf`</li></ul>|

## Example Response Body

The response body is binary data of the `.png` representation of the Lightning Experience dashboard.

