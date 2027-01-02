---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7723d5a9a80031e5c058ddcf082ca0390d20073f02ac89716e824304efa7807
title: Invoice Ingestion Output Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-invoice-ingestion-output-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-invoice-ingestion-output-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87072fcf2c77e58b47e85057353ca178f5fa9242245c962bcece044a994d9f11
products:
  - Revenue Cloud
---

# Invoice Ingestion Output Error

Output representation of the details of an invoice generation error.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code that indicates the type of error.|Small, 63.0|63.0|
|`message`|String|Message that states the reason for error, if any.|Small, 63.0|63.0|
|`reference​Id`|String|Reference ID that maps to the subrequest’s response and can be used to reference the response in later subrequests.|Small, 63.0|63.0|

