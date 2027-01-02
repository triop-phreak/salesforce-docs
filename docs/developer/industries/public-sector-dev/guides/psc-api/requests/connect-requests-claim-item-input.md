---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03de762bf8b69dcfca7275038049a777ea619c5bbff3ccf9f780a0870593c5d8
title: Claim Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-claim-item-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-claim-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a8c99086eafa27222f28443e8dd065476081fc4933e9869ce23d8839c7f889c
products:
  - Public Sector
---

# Claim Item Input

Use this input to provide a claim item.

## Root XML Tag

`<ClaimItemInput>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`authorizedProductDeliveryId`|String|Authorized Product Delivery ID|Optional|68.0|
|`currentAddress`|AddressInputRepresentation|Current address of the claim item.|Optional|68.0|
|`customFields`|ConnectApi.OutboundPaymentsCustomFieldInput[]|List of custom fields on this claim item.|Optional|68.0|
|`description`|String|Description of the claim item.|Optional|68.0|
|`endDate`|String|End date of the claim item.|Optional|68.0|
|`name`|String|Name of the claim item. If omitted, `authorizedProductDeliveryId` must be provided, and the name is set from the related authorized product delivery name. If both values are omitted, the API returns an error.|Optional|68.0|
|`productId`|String|ID of the product.|Optional|68.0|
|`providerId`|String|ID of the provider.|Optional|68.0|
|`quantity`|Double|Quantity of the claim item.|Optional|68.0|
|`startDate`|String|Start date of the claim item.|Optional|68.0|
|`unitOfMeasureId`|String|ID of the unit of measure.|Optional|68.0|

