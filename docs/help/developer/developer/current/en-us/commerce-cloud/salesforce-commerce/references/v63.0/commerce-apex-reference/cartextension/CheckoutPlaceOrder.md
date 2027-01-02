---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2127bb29fa94bd1f72e5354fab0dc8570b1f8a7720ff3661b22b9bc73fa0bbd0
title: virtual CartExtension.CheckoutPlaceOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v63.0/commerce-apex-reference/cartextension/CheckoutPlaceOrder.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CheckoutPlaceOrder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ac3ccb5dfcdf2071c33b5501f706fb61beba7d3c14f732f582aa86fbed9b815
products:
  - B2B Commerce
---
# virtual CartExtension.CheckoutPlaceOrder

Entry point for the Cart validations during Place Order. The Salesforce app will call the `validate`
method when starting Place Order validations. To implement custom validation orchestration and handling logic, extend this
class and override the `validate` method.

## Constructors

### `global CheckoutPlaceOrder()`

Default constructor

---

## Methods

### `global virtual PlaceOrderResponse validate(PlaceOrderRequest request, List<String> domainList)`

Calls specific validation that validates the given cart. Can be overridden with custom logic. To access the overridden method, call `super.validate()`. Returns PlaceOrderResponse.

#### Parameters

| Param               | Description                                                                                                      |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `PlaceOrderRequest` | The [CartExtension.PlaceOrderRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PlaceOrderRequest.md) to act on.                                         |
| `domainList`        | A list of domain names to validate against. Supported values are: TAXES, PRICING, PROMOTIONS, PAYMENT, SHIPPING. |

---
