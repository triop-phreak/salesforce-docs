---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f481fdda8a99cdcbc1b48ddf90e824baea676d8296700d2204c50c4bf658754
title: ExtlRecShrLead
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-extlrecshrlead.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrlead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f01ee08ec931de0f3d3b303db7c40dfe8e226fcd9408c55a4d53581b71365c8
products:
  - Salesforce Platform
---
# ExtlRecShrLead

Represents the Lead record of a vendor org if you’re a partner. If you’re a vendor for Partner Connect, this object represents a partner org.

In a related list, the label of this object is Connected External Leads.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To see this object, enable Partner Connect or Partner Connect for Vendors. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

## Fields

### ExtlRecShrCnctId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the external record share connection.

This field is a relationship field.
- **Relationship name:** ExtlRecShrCnct
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrCnct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrcnct.html)

### LeadId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the partner lead.

This field is a relationship field.
- **Relationship name:** Lead
- **Relationship type:** masterdetail
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** For internal use only.

