---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dc4cefc3cc92945d520589a107ceb0f63af22d57e149e534091b55236b66565
title: ExtlRecShrFieldMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlrecshrfieldmap.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrfieldmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e433bf3726e3b134fb23ae99afae428e921748afdfbccb2bbc791f245ad380f2
products:
  - Salesforce Platform
---
# ExtlRecShrFieldMap

Represents the external record share field mapping between the sender and receiver for Partner Connect.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To see this object, enable Partner Connect or Partner Connect for Vendors. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

## Fields

### ImportedFieldId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the ExtlRecShrField record containing the field data sent from the external system.

This field is a relationship field.
- **Relationship name:** ImportedField
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrField](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrfield.html)

### InternalFieldId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the ExtlRecShrField record containing the field data received on the internal system.

This field is a relationship field.
- **Relationship name:** InternalField
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrField](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrfield.html)

