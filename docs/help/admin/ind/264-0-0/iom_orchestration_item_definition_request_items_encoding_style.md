---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fdda309430bd620c2b3988509facef5976a454493ac8836983daca38b146a53
title: Orchestration Item Definition Request Items Encoding Style
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_orchestration_item_definition_request_items_encoding_style.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_orchestration_item_definition_request_items_encoding_style.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e28d52d99468afbfa58cc0b1d300eaac7bfa851666b60f8a9c5d19b648677d8
description: In the Orchestration Item Definition screen, choose whether to produce flat or structured JSON for requests.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestration Item Definition Request Items Encoding Style

In the Orchestration Item Definition screen, choose whether to produce flat or structured JSON for requests.

![An image of the Request Items Encoding Style drop-down menu, showing None, Flat, and Structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-orch-def-req-style.png)In the **Orchestration Item Definition** screen, choose which encoding style you want your request to be. You can choose from **None**, **Flat**, or **Structure**.

The following image shows an example hierarchy:![A fulfillment request, showing a main item (Mobile Billing specification) with three items underneath as sub items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-orch-style-hierarchy.png)

The fulfillment request example produces the following JSON with a flat encoding style:

```json
{
    "orderItemsWithAttrs": [
    {
        "id": "a1f3i000000UcNUAA0",
        "attrs": {
            "Billing code": "VLO_MOB_PLAN"
        }
    },
    {
        "id": "a1f3i000000UcNVAA0",
        "attrs": {
            "Billing code": "VLO_SIM"
        }
    },
    {
        "id": "a1f3i000000UcNWAA0",
        "attrs": {
            "Billing code": "VLO_RMNG"
        }
    },
    {
        "id": "a1f3i000000UcNXAA0",
        "attrs": {
            "Call forward no": "+123456789",
            "Billing code": "VLO_CALL_FWD"
        }
    }
    ]
}
```

The fulfillment request produces the following JSON with a structured encoding:

```json
{
    "orderItemsWithAttrs" : [ 
    {
      "id" : "a1f3i000000UcNUAA0",
      "attrs" : {
          "Billing code" : "VLO_MOB_PLAN"
      },
      "orderItemsWithAttrs" : [ 
      {
          "id" : "a1f3i000000UcNVAA0",
          "attrs" : {
              "Billing code" : "VLO_SIM"
          }
      }, 
      {
          "id" : "a1f3i000000UcNWAA0",
          "attrs" : {
              "Billing code" : "VLO_RMNG"
          }
      }, 
      {
          "id" : "a1f3i000000UcNXAA0",
          "attrs" : {
              "Call forward no" : "+123456789",
              "Billing code" : "VLO_CALL_FWD"
          }
       } 
       ]
    } 
    ]
}'s
```