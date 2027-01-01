---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67ebccaff717f9a1a54e29df6b59d680a361657dde347a8a06b0f4c526c64875
title: Freeze Order Request and Response for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_freeze_order_request_and_response_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_freeze_order_request_and_response_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1663b48d3d51ebe1be26c0376d9f6194f18b9f12ab2430322332f67c52d5f74
description: If a user chooses to freeze a submitted order or stop it from proceeding, Order Management Integration Layer sends a Freeze Order request.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Freeze Order Request and Response for Order Management Integration Layer

If a user chooses to freeze a submitted order or stop it from proceeding, Order Management Integration Layer sends a Freeze Order request.

Example of a Freeze Order request sent from Order Management Integration Layer to the order management system:

```
{
 "orders": [{
  "orderId": "8016g000000LD9RAAW"
 }]
}
```

In response to the Freeze Order request, the following response might be provided by the order management system indicating that the freeze request has been accepted by the order management system:

```
[{
 "orderId": "8011U000000Tq5l",
 "state": "Accepted",
}]
```

In the above example, the orderId field is mandatory and should contain the Salesforce ID of the order that is frozen. The state is also mandatory and should contain either `Accepted` or `Rejected`. No other values are recognized by Order Management Integration Layer.

Example response if the freeze order is rejected:

```
[
 // Supplemental Order Item rejected
 {
  "orderItemId": "8021U000000hv6T",
  "state": "Rejected",
  "reasonCode": "PONR",
  "reasonDescription": "Point of Non Return is reached"
 },
 // Supplemental Order rejected
 {
  "orderId": "8011U000000Tq5l",
  "state": "Rejected",
  "reasonCode": "PONR",
  "reasonDescription": "Point of Non Return is reached"
 },
]
```

In the previous example, orderId is mandatory and should contain the Salesforce ID of the order that is frozen. State is mandatory and should contain the either `Accepted` or `Rejected`. No other values are recognized by Order Management Integration Layer.

The reasonCode field is mandatory if state = `Rejected`. The valid value for reasonCode is: `PONR` (point of no return).

The reasonDescription field is optional. It should contain text that describes the reason for the rejection.

## Invoking CPQ Response Handler

The following code samples illustrate how to invoke the CPQ response handler.

1. Create the response as shown previously on this page.
2. Invoke the following method:
    
    ```
    Map<String, Object> responseMap = new Map<String, Object>
    {
      'orderId' => ordId,
      'state' => 'Accepted'
    };
    String responseString = JSON.serialize(responseMap);
    OdinHelper.processFreezeResponse(responseString);
    ```
    
    The following code sample shows a freeze order rejected scenario:
    
    ```
    Map<String, Object> responseMap = new Map<String, Object>
    {
      'orderId' => ordId,
      'state' => 'Rejected',
      'reasonCode' => 'PONR',
      'reasonDecription' => 'Point of Non Return is reached'
    };
    String responseString = JSON.serialize(responseMap);
    OdinHelper.processFreezeResponse(responseString);
    ```