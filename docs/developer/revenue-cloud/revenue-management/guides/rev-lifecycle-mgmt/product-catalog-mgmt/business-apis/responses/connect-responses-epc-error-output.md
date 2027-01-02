---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 913d0e804eb7f272721f070716c188a37dc75918a6a20ac8a8853fe6af39744a
title: Error Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-epc-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-epc-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dfdcc886a8b2fd1658b67d5bb803111cb7ef4573b881b849447bf52e1fcdec2
products:
  - Revenue Cloud
---

# Error Output

Output representation of the error details.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error​Code`|String|Code of the error message.|Small, 60.0|60.0|
|`message​Detail`|String|Details of the error message.|Small, 60.0|60.0|
|`message​Title`|String|Title of the error message.|Small, 60.0|60.0|
|`node​ProductId`|String|ID of the product node.|Small, 61.0|61.0|
|`record​Id`|String|ID of the record.|Small, 60.0|60.0|
|`record​Name`|String|Name of the record.|Small, 60.0|60.0|
|`related​ObjectNodes`|[Invalid Related Object Node](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invalid-related-object-node-output.md)[]|List of related object nodes with errors.|Small, 62.0|62.0|
|`source`|String|Name of the API that’s the source of the error.|Small, 60.0|60.0|

