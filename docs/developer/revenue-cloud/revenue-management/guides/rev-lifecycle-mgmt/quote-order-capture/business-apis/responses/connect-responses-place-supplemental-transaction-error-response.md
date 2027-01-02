---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52f69e798c955d56f270b584d0c061fb6a98c97e7220d3334316e204f3bceba8
title: Supplemental Transaction Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-place-supplemental-transaction-error-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-supplemental-transaction-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3078d05589c068773c8a6df7bef73962505852e29a1eaa1a029fcbe3bda6885
products:
  - Revenue Cloud
---

# Supplemental Transaction Error Response

Output representation of the error details associated with the Place Supplemental Transaction API.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code for the resultant error.|Small, 64.0|64.0|
|`message`|String|Message stating the reason for error, if any.|Small, 64.0|64.0|
|`referenceId`|String|Unique ID that’s associated with the specific error for tracking and reference purposes.|Small, 64.0|64.0|

