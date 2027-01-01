---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3b5eb65910a5decff105a9abf542d112f7fab730618e619eb0d9d15956bed43
title: Unfreeze Order Request and Response for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_unfreeze_order_request_and_response_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_unfreeze_order_request_and_response_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cceb7470f2a391e56271696b09aef2542fa40a2e139569f0b54f298dd6406e5d
description: When order fulfillment is frozen (or paused) the user can unfreeze the order by issuing a request to unfreeze (or resume) the order.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Unfreeze Order Request and Response for Order Management Integration Layer

When order fulfillment is frozen (or paused) the user can unfreeze the order by issuing a request to unfreeze (or resume) the order.

Example Unfeeze Order request sent from Order Management Integration Layer to the order management system:

```
{
 "orders": [{
  "orderId": "8016g000000LD9RAAW"
 }]
}
```

The order management system might provide the following response indicating that the Unfreeze Order request has been accepted by the order management system:

```
[{
 "orderId": "8011U000000Tq5l",
 "state": "Accepted",
}]
```

The orderId field is mandatory and should contain the Salesforce ID of the order that is frozen. The state is also mandatory and should contain `Accepted`. No other values are recognized by Order Management Integration Layer.

## Invoking the CPQ Response Handler

The following code samples illustrate how to invoke the CPQ response handler.

1. Create the response as illustrated above.
2. Invoke the following method:
    
    ```
    Map<String, Object> responseMap = new Map<String, Object>{
     'orderId' => ordId,
     'state' => 'Accepted'
    };
    String responseString = JSON.serialize(responseMap);
    OdinHelper.processUnfreezeResponse(responseString);
    ```