---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e1f631f4098a1dfe7b60f9b04a10e4afc091a53a5cc7e78c913d841317e1e5b
title: Pricing Recipe Valid Elements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-valid-elements-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-valid-elements-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b057581116120b1888ba884cc920a6ab859c580ca84cb2a03d8a3608f8b47cf2
products:
  - Revenue Cloud
---

# Pricing Recipe Valid Elements

Output representation containing the list of valid pricing element type API names for a given Pricing Usage Sub Type.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Error message when the `isSuccess` property is false. This property value is blank when the `isSuccess` property is true.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the request was successful (`true`) or not (`false`).|Big, 68.0|68.0|
|`validPricingElements`|String|List of valid pricing element type API names for the given sub usage type. This property value includes an empty list when the `isSuccess` property is false.|Big, 68.0|68.0|

