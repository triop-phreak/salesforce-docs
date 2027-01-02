---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d90d355470e320b5f0a59b2eaa4faa51782c52da186ddba2558096d997c183a2
title: ConnectApi.CapacityRequestInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-capacity-request.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-capacity-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 367135e230c59bfa62364a190782c71394601b27a496ae3acb8ae49582a70e3b
products:
  - Salesforce Platform
---

# ConnectApi.CapacityRequestInputRepresentation

Request related to a location’s fulfillment order capacity.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`actionRequestId`|String|Unique string that identifies the request. Can be a UUID. Use the action request IDs in response data to identify which requests succeeded or failed.|Required|55.0|
|`locationId`|String|ID of the location associated with the request.|Required|55.0|

