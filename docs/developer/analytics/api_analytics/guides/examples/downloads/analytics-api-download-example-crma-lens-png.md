---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9bd3835b8e6b602a0ba71a7d7a6be484133cecda24a3ed9f3da8d076b39e929
title: Download a CRM Analytics Lens as a PNG
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/downloads/analytics-api-download-example-crma-lens-png.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-download-example-crma-lens-png.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcfebbfe31d4a0743a6548c02a6ad8e20fc0357504d4bcac8faf608a3fa13c78
products:
  - CRM Analytics
---

# Download a CRM Analytics Lens as a PNG

Download a CRM Analytics lens as an image.

Use a request on the [Analytics Download](https://developer.salesforce.com/docs/analytics/reference/download/analytics-api-download-reference-resource.md) resource to download a CRM Analytics lens as a `.png` binary file.

**note:** Downloads are requested by entering the URI in a browser address bar.

## Example Usage

```nolang
<domain>/analytics/download/lens/0FKB0000000xxxxxxx.png
```

|Parameter|Description|
|---------|-----------|
|`assetType`|Required. Specifies what type of Analytics asset to download. Valid values are:<ul><li>`dashboard`</li><li>`lens`</li><li>`lightning-dashboard`</li><li>`report`</li></ul>|
|`assetId`|Required. Specifies the Analytics asset id to download.|
|`downloadType`|Required. Specifies what file type to download the Analytics asset as. Valid values are:<ul><li>`png`</li><li>`pdf`</li></ul>|

## Example Response Body

The response body is binary data of the `.png` representation of the CRM Analytics lens.

