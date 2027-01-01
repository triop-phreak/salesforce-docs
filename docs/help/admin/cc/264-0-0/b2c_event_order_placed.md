---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3eac58c5c3334b31fe97a472acda07e6d330c8b45d962074ea9b61d3b96c91e
title: Order Placed Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_event_order_placed.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_event_order_placed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ca70e6d7429cdc08c872dc88596cf366c18d2d19fdfdee99212849645b98f12
description: When order placed eventing is enabled, B2C Commerce fires the order placed event after placement commits and delivers the current Admin Orders API order as the webhook body.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Order Placed Event

When order placed eventing is enabled, B2C Commerce fires the order placed event after placement commits and delivers the current Admin Orders API order as the webhook body.

**Available in:** B2C Commerce release 26.10 and later.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

## Event ID

| Event ID | Description | When Fired |
| --- | --- | --- |
| `sf.cc.order.placed` | Order placed successfully | At the end of order placement, after the placement transaction commits, when order placed eventing is enabled. If the placement transaction rolls back, then B2C Commerce discards the event. |

## HTTP Headers

The order placed event uses the standard B2C Commerce platform headers documented in [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type."). For this event, `x-sf-cc-event-id` is the event type `sf.cc.order.placed`. That header isn't a unique identifier for one delivery. `x-sf-cc-site-id` is the site where the order was placed, and it's the site used to resolve a site-scoped route. Register an organization-wide route or a route for an individual site. To configure the route, see [Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5 "Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors."). The body has no event identifier, so treat repeated deliveries for the same `orderNo` as the same order.

## JSON Payload

The webhook body is the [Order](https://developer.salesforce.com/docs/commerce/commerce-api/references/orders?meta=type%3AOrder) resource from the B2C Commerce Admin Orders API. B2C Commerce builds the body when it delivers the event, from the order's state at that time, in the site's default locale. The body doesn't include an event type or an event ID. The event type is carried in `x-sf-cc-event-id`. Field presence and values vary with the order, customer, payment, promotion, shipping, fulfillment, and environment configuration.

The body groups order data as follows.

| Field Group | Examples | Description |
| --- | --- | --- |
| Order identity and status | `orderNo`, `externalOrderNo`, `status`, `confirmationStatus` | Identifies the order and its order-level state |
| Dates and references | `placeDate`, `creationDate`, `createdBy`, `invoiceNo` | Order timestamps and business references |
| Customer and addresses | `customerInfo`, `billingAddress`, `shippingAddress` | Customer information and order addresses |
| Financial values | `currency`, `productSubTotal`, `productTotal`, `orderTotal`, `taxTotal` | Order totals and currency |
| Products | `productItems` | Products on the order, including item prices, quantities, discounts, and taxes |
| Payments and shipping | `paymentInstruments`, `shipments`, `shippingItems` | Payment instruments and fulfillment data |

## Example: Order Placed Event

Values in this B2C Commerce order placed event example are synthetic. Payment tokens and transaction identifiers are non-functional. A real order can omit optional fields.

```json

{
  "adjustedMerchandizeTotalTax": 2.45,
  "adjustedShippingTotalTax": 0.30,
  "billingAddress": {
    "address1": "123 Example Street",
    "address2": "Suite 100",
    "city": "Example City",
    "countryCode": "US",
    "firstName": "Test",
    "fullName": "Test User",
    "lastName": "User",
    "phone": "5550100000",
    "postalCode": "00000",
    "stateCode": "CA"
  },
  "confirmationStatus": "confirmed",
  "createdBy": "storefront",
  "creationDate": "2026-01-15T12:00:00.000Z",
  "currency": "USD",
  "customerInfo": {
    "customerId": "test-customer-id",
    "customerName": "Test User",
    "email": "test.user@example.com",
    "guest": true
  },
  "customerLocale": "en_US",
  "exportStatus": "ready",
  "invoiceNo": "TEST-INVOICE-001",
  "lastModified": "2026-01-15T12:00:00.000Z",
  "merchandizeTotalTax": 2.45,
  "orderNo": "TEST-ORDER-001",
  "orderTotal": 57.74,
  "paymentInstruments": [
    {
      "paymentCard": {
        "cardType": "Visa",
        "creditCardExpired": false,
        "creditCardToken": "test-token",
        "expirationMonth": 12,
        "expirationYear": 2030,
        "holder": "Test User",
        "maskedNumber": "************1111",
        "numberLastDigits": "1111"
      },
      "paymentInstrumentId": "test-payment-instrument",
      "paymentMethodId": "CREDIT_CARD",
      "paymentTransaction": {
        "amount": 57.74,
        "transactionId": "test-transaction-001"
      }
    }
  ],
  "paymentStatus": "not_paid",
  "placeDate": "2026-01-15T12:00:00.000Z",
  "productItems": [
    {
      "adjustedTax": 2.45,
      "basePrice": 49.00,
      "bonusProductLineItem": false,
      "gift": false,
      "grossPrice": 51.45,
      "itemId": "test-item-001",
      "itemText": "Test Product",
      "minOrderQuantity": 1,
      "netPrice": 49.00,
      "position": 1,
      "priceAfterItemDiscount": 49.00,
      "priceAfterOrderDiscount": 49.00,
      "productId": "TEST-PRODUCT-001",
      "productName": "Test Product",
      "quantity": 1,
      "shipmentId": "test-shipment-001",
      "stepQuantity": 1,
      "tax": 2.45,
      "taxBasis": 49.00,
      "taxRate": 0.05
    }
  ],
  "productSubTotal": 49.00,
  "productTotal": 49.00,
  "shipments": [
    {
      "adjustedMerchandizeTotalTax": 2.45,
      "adjustedShippingTotalTax": 0.30,
      "gift": false,
      "merchandizeTotalTax": 2.45,
      "productSubTotal": 49.00,
      "productTotal": 49.00,
      "shipmentId": "test-shipment-001",
      "shipmentNo": "TEST-SHIPMENT-001",
      "shipmentTotal": 57.74,
      "shippingAddress": {
        "address1": "456 Sample Avenue",
        "address2": "Unit 200",
        "city": "Sample City",
        "countryCode": "US",
        "firstName": "Test",
        "fullName": "Test User",
        "lastName": "User",
        "phone": "5550100001",
        "postalCode": "00000",
        "stateCode": "CA"
      },
      "shippingMethod": {
        "id": "TEST-SHIPPING-METHOD"
      },
      "shippingStatus": "not_shipped",
      "shippingTotal": 5.99,
      "shippingTotalTax": 0.30,
      "taxTotal": 2.75
    }
  ],
  "shippingItems": [
    {
      "adjustedTax": 0.30,
      "basePrice": 5.99,
      "grossPrice": 6.29,
      "itemId": "test-shipping-item-001",
      "itemText": "Shipping",
      "netPrice": 5.99,
      "priceAfterItemDiscount": 5.99,
      "shipmentId": "test-shipment-001",
      "tax": 0.30,
      "taxBasis": 5.99,
      "taxRate": 0.05,
      "type": "fixed_price"
    }
  ],
  "shippingStatus": "not_shipped",
  "shippingTotal": 5.99,
  "shippingTotalTax": 0.30,
  "siteId": "TestSite",
  "status": "new",
  "taxation": "net",
  "taxTotal": 2.75
}
```

## Order Placed Implementation Notes

- B2C Commerce emits the event at the end of order placement for any channel that places the order. Orders created through order import don't emit the event. The event is sent only when the `OrderPlacedEventEnabled` and `EnableEventRouting` feature toggles are enabled. `EnableEventRouting` is on by default, so merchants normally enable only `OrderPlacedEventEnabled`. The event is sent after the placement transaction commits. If that transaction rolls back, the event is discarded.
- The event is site-specific. Configure a connector for one site, or use an organization-wide route. Set the route in Business Manager, or import it through Site Import. If no enabled route matches the site, including an organization-wide route, B2C Commerce sends nothing for orders on that site. To configure the route, see [Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5 "Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.").
- Delivery is best-effort. B2C Commerce can deliver the same order more than once, and an event can be lost. For retry and delivery behavior, see [Set Up Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5 "Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.").
- The body follows the Admin Orders API order representation and is built from the order's current state at delivery. Adding fields to that representation can add fields to later events. Don't rely on a field that the order doesn't populate.
- The registered payload schema for this event describes only an internal trigger (`orderNo`, `siteId`). Don't use it to build a consumer. The webhook body is the Order resource.
- If the order no longer exists, or hasn't reached a placed state (for example, it failed), B2C Commerce drops the event and doesn't retry it.
- If B2C Commerce can't enqueue the event, order placement still succeeds, and the event isn't sent.

#### See Also

- [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type.")
- [B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5 "Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.")