---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61606b55b301df7093562a890ceb05ae56b8b416df94295b8502a474bda6fa9b
title: Error Response for Batch Invoice Document Generation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-batch-invoice-doc-gen-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-batch-invoice-doc-gen-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85684c1b451947846da6aba65f2e924723aff7bc563ed90de5e275b1e5397e9f
products:
  - Revenue Cloud
---

# Error Response for Batch Invoice Document Generation

Output representation of the error details associated with the Batch Invoice Document Generation API.

## JSON Example


```nolang

  "errors": {
    "errorCode": "API_DISABLED_FOR_ORG",
    "message": "Document Generation is not enabled for this org!"
  }

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code for the resultant error.|Big, 63.0|63.0|
|`errorMessage`|String|Error message for the resultant error.|Big, 63.0|63.0|

