---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8583ada768ddea945850a77d8c9d4006b848a8481b0097a940549e5993cd5570
title: ConnectApi.ReleaseHeldFOCapacityInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-release-held-f-o-capacity.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-release-held-f-o-capacity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de743d608beff8c96495a80c4adf81aaa350d710a4459df3b235ac8b2cb6043d
products:
  - Salesforce Platform
---

# ConnectApi.ReleaseHeldFOCapacityInputRepresentation

Request to release held fulfillment order capacity at one or more locations. Can correspond to one action call.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`releaseHeldFO​CapacityRequests`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ReleaseHeldFO​CapacityRequest​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-release-held-f-o-capacity-request.md)>|List of requests to release held fulfillment order capacity at one or more locations.|Required|55.0|

