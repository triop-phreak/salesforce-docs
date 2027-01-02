---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 025585c57ffcd4e3f9da7c5549df90f2ac0f48c7b0f6bb2b75eb3fd0d00954c4
title: Order Product Spec Listing Behaviour
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/order-product-spec-listing-behaviour.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/order-product-spec-listing-behaviour.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10164dac9e1fd1c5cbdae841f44c0c7771bb7cfeddd6b10baa0c79d20cd06421
products:
  - Industry Solutions
---
# Order Product Spec Listing Behaviour

An order product specification (OrderItemSpec) with its ID, name, and listing behavior (Open or Closed).

## JSON example

```json
{
  "id": "0OSRM00000004Cx2AAE",
  "name": "Standard Order Spec",
  "listingBehaviour": "Open"
}
```

## Properties

| Property Name      | Type   | Description                                                                      | Filter Group and Version | Available Version |
| ------------------ | ------ | -------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `id`               | String | The ID of the order product specification (OrderItemSpec).                       | Small, 68.0              | 68.0              |
| `listingBehaviour` | String | The listing behavior, either Open or Closed, based on IsClosedAuthorizationList. | Small, 68.0              | 68.0              |
| `name`             | String | The name of the order product specification.                                     | Small, 68.0              | 68.0              |
