---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bee469f395a7d71f602e2949a8e9f4b6cc6e41723de711c27d73379b95b215ae
title: virtual CartExtension.CheckoutPlaceOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/cartextension/CheckoutPlaceOrder.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CheckoutPlaceOrder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 420c32d13c116ea9c00fb8eaaf5329938540e790e061b51bc2d84d8401407626
products:
  - B2B Commerce
---
# virtual CartExtension.CheckoutPlaceOrder

Entry point for the Cart validations during the [Place Order Actions API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_place_order_v2.htm). The Salesforce app will call the `validate` method when starting Place Order Actions API validations. To implement custom validation orchestration and handling logic, extend this class and override the `validate` method.

## Constructors

### `global CheckoutPlaceOrder()`

Default constructor

---

## Methods

### `global virtual PlaceOrderResponse validate(PlaceOrderRequest request, List<String> domainList)`

Calls specific validation that validates the given cart. Can be overridden with custom logic. To access the overridden method, call `super.validate()`. Returns [PlaceOrderResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PlaceOrderResponse.md).

#### Parameters

| Param               | Description                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| `PlaceOrderRequest` | The [CartExtension.PlaceOrderRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PlaceOrderRequest.md) to act on.                                |
| `domainList`        | A list of domain names to validate against. Supported values are: TAXES, PRICING, PROMOTIONS, SHIPPING. |

---

Key considerations for using the `CheckoutPlaceOrder` extension:

- Trigger Custom Validation Messages — To display a validation message to a buyer, merchants must throw a custom exception whose class name includes `PlaceOrderValidationException` and provide the corresponding message in the exception. The message is displayed to the buyer exactly as defined. Merchants are expected to handle localization, ensuring that the message is translated appropriately for the buyer’s locale.
- Single Callout Restriction — Only one external HTTP callout is supported per Apex transaction.
- Supported APIs — This implementation is supported only with the enhanced [Place Order Actions API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_place_order_v2.htm). It isn’t supported with the [Checkout Orders API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_place_order.htm).
- No DML or Asynchronous Processing — DML operations and asynchronous processing mechanisms, including @future, Queueable, and other async Apex calls, aren't permitted due to Apex runtime constraints.
- Cart Validation Only — This implementation supports validation of the specified cart only. Modifications to the Cart ([WebCart](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcart.htm)) object within the Apex execution context aren't supported, including INSERT, UPDATE, and DELETE operations.

**See Also**

- [_B2B Commerce Developer Guide_: Place Order Service Extension Example](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/extension-provider-examples.html)
