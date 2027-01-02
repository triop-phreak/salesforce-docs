---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 797c7458aeed4565cfd969b35ff46400135924389c9bdce7cb4fa2834cb42d19
title: Create Supplemental Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-create-supplemental-order.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-create-supplemental-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39d60e891a4b269225048bed807191d507a88d9dc801f80a43aabeefc705c27a
products:
  - Industry Solutions
---
# Create Supplemental Order

For CME Winter '20 and later releases, a supplemental order can be created to amend or cancel the previous order.

For releases prior to CME Winter '20, any supplemental order is treated as an order cancellation. See [In-Flight Order Cancellation](https://help.salesforce.com/s/articleView?id=ind.comms_cancel_an_in_flight_order.htm&type=5).

```nolang
POST /v2/cpq/carts/{order_ID}/cancel
```

This API supports the guest user enhancements that Salesforce introduced with the Winter ‘21 release. To encrypt and decrypt data for guest users, use the `UserSecurity` class with this API. See Guest User Technical Details.

For additional information, ​see UserSecurity Class and CPQ and Digital Commerce Changes for Guest Users.


## Remote Method

```nolang
createSupplementalOrder
```

## Apex Method

Use this CpqAppHandler method with the following inputs to create a supplemental order for an order that is already in a frozen state.

- currentOrdId: The ID of the current order

- intentForSupplement: A string indicating the reason for creating the supplemental order, which can be `Cancel` (the default) or `Amend`. If the intent is not specified, `Cancel` is used.

```nolang
public static Id createSupplementalOrder(Id currentOrdId, String intentForSupplement)
{
    final String methodName = 'createSupplementalOrder';
    Map<String, Object> inputMap = new Map<String, Object>
    {
        'cartId' => currentOrdId,
        'intent' => intentForSupplement,
        'methodName' => methodName
    };
    Map<String, Object> outputMap = new Map<String, Object>();
    Map<String, Object> optionsMap = new Map<String, Object>();
    vlocity_cmt.CpqAppHandler handler = new vlocity_cmt.CpqAppHandler();
    handler.invokeMethod(methodName, inputMap, outputMap, optionsMap);

    // traverse the result that was returned, to find the supplemental order id.
    vlocity_cmt.JSONResult result = (vlocity_cmt.JSONResult) outputMap.get('result');
    vlocity_cmt.JSONRecord record = result.records[0];
    Id supplementalOrderId = (Id) record.fields.get('supplementalOrderId');
    return supplementalOrderId;
}
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see [Cart-Based API Swagger Reference](https://developer.salesforce.com/docs/industries/cme/references/cpq?meta=Summary).

## Resource Information

| Response Format | JSON                                                            |
| --------------- | --------------------------------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/cpq/carts/{order_ID}/cancel` |

## Example Request

```nolang
POST
/services/apexrest/v2/cpq/carts/{order_ID}/cancel
```


## Example Request Body

```nolang
{
  "cartId": "order_ID",
  "subaction": "createSupplementalOrder",
  "intent": "Amend"
}
```

## Message Codes

| Code            | Description                                                                                                                                                                                                                            |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SUPPLEMENT-1101 | The createSupplementalOrder API accepts the intent parameter and its valid values: `Amend` and `Cancel` (the default). If no value is passed, it is defaulted to `Cancel`. If an invalid value is passed, this error code is returned. |
| SUPPLEMENT-1102 | An internal error occurred during the createSupplementalOrder API call.                                                                                                                                                                |
| SUPPLEMENT-1103 | When the createSupplementalOrder API is invoked on an original order and the IsChangesAllowed flag is set to false, this code is returned.                                                                                             |
| SUPPLEMENT-1104 | When the createSupplementalOrder API is invoked on an order that is in a state other than In Progress, this error code is returned.                                                                                                    |
| SUPPLEMENT-1105 | When the createSupplementalOrder API is invoked on an order that requires pricing and pricing implementation errors out, then this code is returned.                                                                                   |
| SUPPLEMENT-1106 | When the createSupplementalOrder API is invoked on an original order that already has a supplemental order, this code is returned.                                                                                                     |

**See Also**

- [Cancel Order](https://developer.salesforce.com/docs/industries/cme/guide/comms-cancel-order.md)
