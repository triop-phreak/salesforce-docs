---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 000c51793b654a7893ba403e7836118f5757f1ae5dfb62c23cce6b157e486a03
title: virtual CartExtension.SplitShipmentService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/cartextension/SplitShipmentService.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/SplitShipmentService.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e06586f728760901f7b90d8227da7929bb2f1c5cfda5bd999e21944f80dfdcb
products:
  - B2B Commerce
---
# virtual CartExtension.SplitShipmentService

Entry point for Split Shipment Extensibility. To implement custom Item Arrangement logic, extend this
class and override the `arrangeItems` method.

## Constructors

### `global SplitShipmentService()`

Default constructor

### `global SplitShipmentService(CartExtension mockService)`

Constructs Split Shipment Service with a mock service for Apex testing.

#### Parameters

| Param         | Description                                                          |
| ------------- | -------------------------------------------------------------------- |
| `mockService` | Mock service which is used to call the default Split Shipment logic. |

---

## Methods

### `global virtual void arrangeItems(ItemArrangementRequest request)`

Any class that extends this class can call the default Split Shipment Service by calling this method via `super.arrangeItems(request)`. It can also be overridden with custom logic.

#### Parameters

| Param     | Description |
| --------- | ----------- |
| `request` |             |

---
