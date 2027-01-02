---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e00d18d8630c71f9920f63e480243c1fb496270741d41bc2445a1763861c8c62
title: Batch Invoice Document Generation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-batch-invoice-doc-gen-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-batch-invoice-doc-gen-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06044a3b632612198d1990169b1329b519374f2cc06f856aed119453144fe767
products:
  - Revenue Cloud
---

# Batch Invoice Document Generation

Output representation of the request to generate or regenerate the PDF documents for the invoices that are in the `Draft` or `Posted` status.

## JSON Example


```nolang
{
  "errors": [
    {
      "errorCode": "API_DISABLED_FOR_ORG",
      "errorMessage": "Document Generation is not enabled for this org!"
    },
    {
      "errorCode": "INVALID_API_INPUT",
      "errorMessage": "Invalid Invoice Batch Run Id"
    }
  ],
  "requestIdentifier": "5IRDU000000009i4AA",
  "success": false
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Batch Invoice Document Generation Error []](connect-responses-batch-invoice-doc-gen-error.md)|Details of the error if the operation fails.|Big, 63.0|63.0|
|`requestIdentifier`|String|Unique ID that’s associated with the specific error, and is used for tracking and referencing the request.|Big, 63.0|63.0|
|`success`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|Big, 63.0|63.0|

