---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 184449c693473f74d9de68d35c86c0bde4dba32914d806ecf593c53129d78b5c
title: ExtlRecShrOpportunity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-extlrecshropportunity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshropportunity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1797c7b47cb14548e647c3647c429efe1eacbb5d8e7c775e1339e0f676f54871
products:
  - Salesforce Platform
---
# ExtlRecShrOpportunity

Represents the opportunity for Partner Connect in the vendor org if you’re a partner and the partner org if you’re the vendor.

The label of this object in the related list is Connected External Leads.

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

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** For internal use only.

### OpportunityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the associated opportunity.

This field is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** masterdetail
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

