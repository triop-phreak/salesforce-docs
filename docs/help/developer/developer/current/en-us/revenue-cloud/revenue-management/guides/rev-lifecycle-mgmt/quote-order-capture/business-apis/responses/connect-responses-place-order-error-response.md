---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b2117c1001ee98166313eca36fa6f2ddaf9d2150db291eee85c63761aafddbc
title: Place Order Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-place-order-error-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-order-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2624860b08794beca0eaf7cee06c6d7b3e761055a54c3d6543cf776ffe71f30a
products:
  - Revenue Cloud
---

# Place Order Error Response

Output representation of the error response for the place order request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code representing the type of error encountered during the place order create request.|Small, 60.0|60.0|
|`message`|String|Message stating the reason for the error, if any.|Small, 60.0|60.0|
|`reference​Id`|String|Reference ID associated with the specific error instance for tracking and reference purposes.|Small, 60.0|60.0|

