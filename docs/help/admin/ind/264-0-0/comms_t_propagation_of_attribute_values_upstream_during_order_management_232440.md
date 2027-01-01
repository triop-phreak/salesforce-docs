---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d7ba81aca5a815f9c3ada2850a67fb057df19f900245f7d54cf71e58c8de3f4
title: Propagation of Attribute Values Upstream During Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_propagation_of_attribute_values_upstream_during_order_management_232440.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_propagation_of_attribute_values_upstream_during_order_management_232440.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78b94746e1ffe572b569e5b57b52854389c91e036a9da5ba42b97979d95bd8ac
description: Order Management can pass attribute values (or propagate them) from downstream orchestration items back upstream to the associated order line item or orchestration item. You can also set up a pair of values, so that if you receive one value from the pair, you pass back a pre-configured value.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Propagation of Attribute Values Upstream During Order Management

Order Management can pass attribute values (or **propagate** them) from downstream orchestration items back upstream to the associated order line item or orchestration item. You can also set up a pair of values, so that if you receive one value from the pair, you pass back a pre-configured value.

For example, let's say during fulfillment, OM makes a callout to receive a TV contract identifier. You want to save this identifier as a commercial asset, because it's required on subsequent orders. OM can pass that identifier back from the fulfillment line request to its source order item.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Order Management Standard passes the values from downstream attributes to upstream attributes. Order Management Plus can pass attribute values to either attributes or fields.

There are three ways to pass values back upstream. For each case, use the appropriate JSON, as described on this page:

- Ad-Verbatim: Sends the exact value that is received in fulfillment to the upstream target.
- List: Sends a value that's been set as a pair to the one received. For example, you might configure it so that if the value received from fulfillment is Yes, then the value sent upstream is Shipped.
- Static: Sends back a pre-defined value at a given point in the orchestration.

## JSON Samples for Mapping Propagation

Samples are provided to get you started: ad-verbatim, list, and static.

## Ad-Verbatim

Here's an example of JSON that passes back the IMSI number:

```
[
  {
    "source_type": "Attribute",
    "source_attr_name": "IMSI number",
    "source_attr_code": "TECH_IMSI",
    "mapping_type": "ad-verbatim",
    "destination_type": "Attribute",
    "destination_attribute_name": "IMSI number"
  }
]
```

## List

Here's an example of the JSON that sends SText1 when Stext is received during fulfillment:

```
[
{
    "transform_mappings":[
        {
            "destination_value":"destination",
            "source_value":"source"
        },
        {
            "source_value":"src",
            "destination_value":"dest"
        }
    ],
    "source_type":"Attribute",
    "source_attr_name":"SText",
    "source_attr_code":"STEXT1",
    "mapping_type":"list",
    "destination_type": "Attribute",
    "destination_field_name": "MyAttributeName"
}
]
```

## Static

Here's an example of JSON that sends back the value Dispatched to an upstream attribute called Shipment Status:

```
[
    {
      "value":"Dispatched",
      "mapping_type":"static",
      "destination_type": "Attribute",
      "destination_field_name": "Shipment Status"
   }
]
```

- **[Propagate Attributes from Fulfillment Requests to Order Items (Back-Propagation)](https://help.salesforce.com/s/articleView?id=ind.comms_t_propagate_attributes_from_fulfillment_requests_to_order_itemsback_propagation__232481.htm&release=264.0.0&type=5)**  
    Configure back-propagation so that data received during fulfillment is passed "back" to an order line item or upstream fulfillment request line.
- **[Saving Values from Order Management Plus to Salesforce](https://help.salesforce.com/s/articleView?id=ind.comms_t_saving_values_from_order_management_plus_to_salesforce_232542.htm&release=264.0.0&type=5)**  
    You may need to save certain parameters from Order Management Plus to Salesforce assets. For example, a provisioning system may respond to Order Management with a device serial number and this information needs to be stored in Salesforce (to be accessed by Technical care team).