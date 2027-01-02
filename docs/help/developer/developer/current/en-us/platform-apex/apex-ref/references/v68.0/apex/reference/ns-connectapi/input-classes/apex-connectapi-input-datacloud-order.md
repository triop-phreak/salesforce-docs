---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81e24e6a7522617eae29efb8c3f4359ab6beaf5f9e03de74c9757b5e457b23d1
title: ConnectApi.DatacloudOrderInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-datacloud-order.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-datacloud-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ba9049abed7829fd0307180722780565f4aa747f56c723c5a1aa63beaaf79e2
products:
  - Salesforce Platform
---

# ConnectApi.DatacloudOrderInput

Input representation for a Datacloud order to purchase contacts or companies and retrieve purchase information.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`companyIds`|String|A comma-separated list of identification numbers for the companies to be purchased.<br/>You can’t include any contact IDs or your purchase fails.|Required to purchase companies|32.0|
|`contactIds`|String|A comma-separated list of identification numbers for the contacts to be purchased.<br/>You can’t include any company IDs or your purchase fails.|Required to purchase contacts|32.0|
|`userType`|[ConnectApi.ConnectDatacloudUserType](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidatacloudusertype)|Indicates the Data.com user type to be used. There are two user types. <ul><li>`Monthly` (default)</li><li>`Listpool`</li></ul>|Optional|32.0|

**See Also**  


-   [postOrder(orderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-datacloud-static-methods.md#postorderorderinput)

