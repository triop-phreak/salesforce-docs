---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 970fc77578ae452f83743314b55d82dceaf056a2ac1b44770febe1408a9ae1c7
title: ExtlRecShrCnctAccnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlrecshrcnctaccnt.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrcnctaccnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acab16dd77abed2b1603a31bc00079b57a4265e76a990ac4c1118c5c511bc722
products:
  - Salesforce Platform
---
# ExtlRecShrCnctAccnt

Represents an association between an account and an external record share connection for Partner Connect.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To see this object, enable Partner Connect or Partner Connect for Vendors. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the account.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ExtlRecShrCnctId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the ExtlRecShrCnct record.

This field is a relationship field.
- **Relationship name:** ExtlRecShrCnct
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrCnct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrcnct.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** For internal use only.

