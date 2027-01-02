---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf8cc1bca1bef194004a15e7ac32e80b973eff1830522c0a865cb3fde66ec251
title: ConnectApi.AuthorizationReversalRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-auth-reversal.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-auth-reversal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e26d05213417efa616f8950f2b2de96c513adf23b1667232465f78e0c3d265ed
products:
  - Salesforce Platform
---

# ConnectApi.AuthorizationReversalRequest

Authorization reversal input consumed by authorization reversal service.

Subclass of [ConnectApi.BaseRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-gateway-callable-base.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|Account for the payment authorization reversal. Must match the payment authorization's account.| |51.0|
|`amount`|Double|Amount of adjustment applied to the payment authorization.| |51.0|
|`comments`|String|Users can add comments to provide additional details about a record. Maximum of 1,000 characters.| |51.0|
|`effectiveDate`|Datetime|Date that the adjustment takes effect on the authorization.| |51.0|

