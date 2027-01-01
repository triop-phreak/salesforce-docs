---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abe03a1e7cee4e6705fc235ac558f47ded590b4bcfe717a348a47661f46b5de4
title: Default Auto Task to Support Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_default_auto_task_to_support_integration_procedures_236370.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_default_auto_task_to_support_integration_procedures_236370.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c7e3087f9fac413d55a3dfc1df7c76651a1f969cbdb3dc17f277b2522867570
description: Omnistudio offers integration procedures (IPs) for working with external systems. Order Management provides a way to send data about your order item or fulfillment request line to an IP with no coding required. Do so by adding an auto task with the XOMAutoTaskInvokeIntegrationProcedure implementation.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Default Auto Task to Support Integration Procedures

Omnistudio offers integration procedures (IPs) for working with external systems. Order Management provides a way to send data about your order item or fulfillment request line to an IP with no coding required. Do so by adding an auto task with the `XOMAutoTaskInvokeIntegrationProcedure` implementation.

When you create an auto task definition, add `XOMAutoTaskInvokeIntegrationProcedure` as the implementation. Then enter the IP information, and you're set. When the auto task is orchestrated, it sends the info off to the IP.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

This topic is about using an autotask to send information to an Omnistudio integration procedure. For information about integration procedures, see Omnistudio Integration Procedures.

## Auto Task Output

An auto task with the implementation of `XOMAutoTaskInvokeIntegrationProcedure` sends JSON containing lots of information about your order or fulfillment request to an IP. The JSON looks like this sample code (but includes all the relevant attributes and values):

```
{
    "billing_account": "BILLING ACCOUNT ID FROM AN ORDER ITEM",
    "service_account": "SERVICE ACCOUNT ID FROM AN ORDER ITEM",
    "order_id": "ORDER ID NUMBER",
    "account_id": "ACCOUNT ID",
    "orchestration_plan_id": "ORCHESTRATION PLAN ID",
    "orchestration_item_id": "ORCHESTRATION ITEM ID",

    "order_items": [
        {
            "id": "ORDER ITEM ID",
            "product_id": "PRODUCT ID",
            "product_code": "PRODUCT CODE",
            "action": "ACTION",
            "sub_action": "SUB-ACTION",
            "supplemental_action": "SUPPLEMENTAL ACTION",
            "attrs": {
                "ATTRIBUTE1 CODE": "ATTRIBUTE1 VALUE",
                "ATTRIBUTE2 CODE": "ATTRIBUTE2 VALUE"
            }
        },
        {
            ANOTHER ORDER ITEM HERE
        }
    ],
    "fulfilment_request_lines": [
        {
            "id": "ORDER ITEM ID",
            "product_id": "PRODUCT ID",
            "product_code": "PRODUCT CODE",
            "inventory_item_id": "INVENTORY ITEM ID",
            "action": "ACTION",
            "sub_action": "SUB-ACTION",
            "supplemental_action": "SUPPLEMENTAL ACTION",
            "attrs": {
                "ATTRIBUTE3 CODE": "ATTRIBUTE3 VALUE",
                "ATTRIBUTE4 CODE": "ATTRIBUTE4 VALUE"
            }
        },
        {
            ANOTHER FULFILLMENT REQUEST LINE HERE
        }
    ]
}
```

## Auto Task Parameters

When you create the auto task, enter **XOMAutoTaskInvokeIntegrationProcedure** as the item implementation.

In the **Auto Task Parameters** field, enter the integration procedure type, followed by an underscore and the integration procedure subtype. These values are found on the relevant Integration Procedure window.

For example, if the integration procedure type is IPTYPE and the integration procedure subtype is IPSUBTYPE, then put IPTYPE\_IPSUBTYPE in the field, using this syntax:

`{ "procedureName" : "IPTYPE_IPSUBTYPE" }`

![The Item Implementation and Auto Task Parameters fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_autotask_ip_int.png)

The sample code shows the response JSON. This response is read by XOMAutoTaskInvokeIntegrationProcedure and looks for the error key in the response.

```
{
    result={
        Order_1=({Id=801Hr000002kzf2IAA, UpsertError=TEST Validation: Validation status cannot be marked as Ok , UpsertSuccess=false, vlocity_cmt__ValidationStatus__c=Ok}),
        error=true,
        errors={DRUpdateOrderValidationStatus={0:0={1=TEST Validation: Validation status cannot be marked as Ok }}},
        errorsAsJson={DRError=TEST Validation: Validation status cannot be marked as Ok , ValidationStatus=, account_id=, billing_account=, fulfilment_request_lines=(), options={}, orchestration_item_id=, orchestration_plan_id=, order_id=, order_items=({action=, attrs=null, id=, product_code=, product_id=, sub_action=null, supplemental_action=null}), ...}, responseType=SObject
    },
    success=false
}
```

For more detailed steps, see [Create an Auto Task with the Create an Auto Task with the XOMAutoTaskInvokeIntegrationProcedure Implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_auto_task_with_the_create_an_auto_task_with_thexomautotaskinvokeintegrationprocedure_implementation_236416.htm&release=264.0.0&type=5 "You can create an orchestration item definition that's configured to invoke an integration procedure (IP). Create an auto task definition using the XOMAutoTaskInvokeIntegrationProcedure implementation, and enter the IP name in the parameters.")

## Update Fulfillment Request Line (FRL) Attribute Values

Most record updates are handled directly from the IP, but you can have Order Management update FRL attribute values (and only FRL attribute values) based on the IP output. For example, if your org is using the JSONAttribute v2 schema, DataRaptors aren't able to update FRL attribute values. Note that if the IP sends back updates to any non-FRL records, those records aren't updated. They generate an error instead.

Have the IP send output using the `List<Map>` type and the following syntax, entering the relevant information where appropriate:

```
{
  "fulfillment_request_lines":
  [
    {
      "id": "FRL_ID",
      "attrs":
      {
        "ATTRIBUTE CODE1": "value",
        "ATTRIBUTE CODE2": "value"
      }
    },
    {
      "id": "FRL2_ID",
      "attrs":
      {
        "ATTRIBUTE CODE3": "value",
        "ATTRIBUTE CODE4": "value"
      }
    }
  ]
}
```

- **[Create an Auto Task with the Create an Auto Task with the XOMAutoTaskInvokeIntegrationProcedure Implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_auto_task_with_the_create_an_auto_task_with_thexomautotaskinvokeintegrationprocedure_implementation_236416.htm&release=264.0.0&type=5)**  
    You can create an orchestration item definition that's configured to invoke an integration procedure (IP). Create an auto task definition using the XOMAutoTaskInvokeIntegrationProcedure implementation, and enter the IP name in the parameters.