---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d2c1061f4d4b999a43f83fa8216b221a21b494332a7484d7ebbc1e871f9c4ff
title: JSONAttribute v2 Support in Industries Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_jsonatrribute_v2_support_in_industries_order_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_jsonatrribute_v2_support_in_industries_order_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe8a80a9ab3562999e41c446b47d1682e7fe16db92e23941d7a648ff2a73ea6c
description: The JSONAttribute v2 attribute model improves performance and storage for technical product data. In Industries Order Management patch release 240.10 and later, you can add a custom setting so that new orders use v2. From the same release, you can also migrate existing inventory items and fulfillment request lines from v1 to v2. Configure Communications, Media, and Energy (CME) Configure, Price, Quote (CPQ) and Industries Order Management to use the same attribute model.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# JSONAttribute v2 Support in Industries Order Management

The JSONAttribute v2 attribute model improves performance and storage for technical product data. In Industries Order Management patch release 240.10 and later, you can add a custom setting so that new orders use v2. From the same release, you can also migrate existing inventory items and fulfillment request lines from v1 to v2. Configure Communications, Media, and Energy (CME) Configure, Price, Quote (CPQ) and Industries Order Management to use the same attribute model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note Turning on the setting doesn’t convert existing records. You must migrate existing fulfillment request lines before @attributeCode mappings can update them.

Prerequisites for Enabling v2

Before you enable v2, make sure that:

- CME CPQ and Industries Order Management use the same attribute model. If CPQ uses v2 and Order Management still uses v1, a Data Mapper Load mapping that uses @attributeCode doesn't update fulfillment request line attributes as expected.
- Your org has the JSONAttribute v2 schema. See [Set Up the JSONAttribute v2 Schema.](https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&type=5&language=en_US)

Enable JSONAttribute v2

The AttributesModel custom setting enables new orders to use v2 and shows the migrate option in XOM Administration. It doesn’t convert existing inventory items or fulfillment request lines. Those records stay on v1 until the migration jobs finish. If those jobs haven’t run, existing fulfillment request lines still use v1.

To make new orders use JSONAttribute v2, and to show the migrate option in the next step, add this AttributesModel custom setting:

- Name: AttributesModel
- Key: AttributesModel
- Value: V2

Migrate existing records. See [Migrate Inventory Items and Fulfillment Request Lines to JSONAttribute v2](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_migrate_inventory_items_and_fulfillment_request_lines_to_jsonattribute_v2.htm&type=5&language=en_US).

Fields after Migration

After you migrate to v2, AttributeSelectedValues\_\_c contains attribute values for existing and new records on these objects:

- Fulfillment request line: AttributeSelectedValues\_\_c
- Inventory item: AttributeSelectedValues\_\_c

Understand @attributeCode Behavior

When CME CPQ and Industries Order Management both use v2, and the fulfillment request line is migrated, a Data Mapper Load mapping that uses @attributeCode updates an attribute only if that attribute is bound to the line’s product.

- The product binding is the attribute definition in the product’s attribute metadata (AttributeMetadata\_\_c on the product related by Product2Id\_\_r).
- Current values are stored in the line’s AttributeSelectedValues\_\_c.
- A key in AttributeSelectedValues\_\_c that has no matching definition in the product’s attribute metadata stays unchanged. That’s expected, including when the key was already on the line.

Example Scenario

  
| Mapping | is Attribute in the product metadata | RESULT |
| --- | --- | --- |
| @MSISDN set to a new value | Yes | AttributeSelectedValues\_\_c updates for MSISDN |
| @OLD\_CODE set to a new value | No | That key stays unchanged, even if it’s already in AttributeSelectedValues\_\_c Order Items |

Troubleshooting Partial Updates

- Confirm that the AttributesModel custom setting is V2 for Order Management and that CME CPQ uses the same model.
- Confirm that the migration job has finished for the fulfillment request lines you’re updating. A line that hasn’t been migrated is still on v1.
- On the line’s product, open the attribute metadata and confirm that the attribute code in the mapping is there. Attribute codes are case-sensitive.
- If the code isn’t in the product metadata, the mapping doesn’t update that value. Add the attribute to the product, or remove the mapping.