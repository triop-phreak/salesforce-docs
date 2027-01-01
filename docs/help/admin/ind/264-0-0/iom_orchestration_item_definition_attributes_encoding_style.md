---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad4347971385986132df851d7d91fa4cf6e23caca2429fc32c20983e67ad46ab
title: Orchestration Item Definition Attributes Encoding Style
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_orchestration_item_definition_attributes_encoding_style.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_orchestration_item_definition_attributes_encoding_style.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77655c5dd47a88efd523d9232b090a41648e64d83774b374fb2d02b651607656
description: In the Orchestration Item Definition screen, choose whether to produce flat or structured JSON for attributes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestration Item Definition Attributes Encoding Style

In the Orchestration Item Definition screen, choose whether to produce flat or structured JSON for attributes.

![An image of the Attributes Encoding Style drop-down menu, showing None, Flat, and Structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-orch-def-attr-style.png)"In the "**Orchestration Item Definition** screen, choose which encoding style you want your payload to be. You can choose from **None**, **Flat**, or **Structure**.

A flat encoding style looks like this:

```json
{    
    "id": "a1f3i000000UcNXAA0",
    "attrs": {        
	"Call forward no": "+123456789",
        "Billing code": "VLO_CALL_FWD"
    }
}
```

A structured encoding style looks like this:

```json
{
    "id": "a1f3i000000UcNXAA0",
    "attrs": [
        {
            "attrCode": "Call forward no",
            "value": "+123456789",
            "attrName": "Call forward no"
        },
        {
            "attrCode": "VLO_BILLING_CODE",
            "value": "VLO_CALL_FWD",
            "attrName": "Billing code"
        }
    ]
}
```