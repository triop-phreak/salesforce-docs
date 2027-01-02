---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1c2767e24690a67f3ce766d963816a57bd4ae632ceb01788c195530b342a16a
title: ExtlRecShrPicklistMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-extlrecshrpicklistmap.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrpicklistmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23b114ed5036f8b41bfcd438007cd2f7b99e6ba81329c354e60859c9af616c5c
products:
  - Salesforce Platform
---
# ExtlRecShrPicklistMap

Represents the external record share picklist field mapping between the partner and vendor system for Partner Connect.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To see this object, enable Partner Connect or Partner Connect for Vendors. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

## Fields

### ImportedPcklstOptionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the external record share picklist option of the external system.

This field is a relationship field.
- **Relationship name:** ImportedPcklstOption
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrPcklstOptn](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrpcklstoptn.html)

### InternalPcklstOptionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the external record share picklist option of the internal system.

This field is a relationship field.
- **Relationship name:** InternalPcklstOption
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrPcklstOptn](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrpcklstoptn.html)

