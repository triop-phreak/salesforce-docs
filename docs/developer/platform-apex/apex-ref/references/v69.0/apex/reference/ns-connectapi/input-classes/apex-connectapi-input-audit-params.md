---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 838bd734ba304f284557583c27c69c4014fd3440a0a9bc6dd1f46c91a4b3ef2d
title: ConnectApi.AuditParamsRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-audit-params.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audit-params.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15905bdc74e551884231d5932e52d614778531a1f840b5b61b356aeb72adddb7
products:
  - Salesforce Platform
---

# ConnectApi.AuditParamsRequest

Audit Parameters input.

This class is abstract.

Superclass of [ConnectApi.BaseRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-gateway-callable-base.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`email`|String|Email of the client that made the request.|Optional|50.0|
|`ipAddress`|String|IP address of the client that made the request.|Optional|50.0|
|`macAddress`|String|Mac address of the client that made the request.|Optional|50.0|
|`phone`|String|Phone number of the client that made the request.|Optional|50.0|

