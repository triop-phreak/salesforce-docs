---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8d08bc89c08519ae9a7f73816c3b312b58bb3d10c1f5e666823777f2d506aac
title: ExtlRecShrCnct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlrecshrcnct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrcnct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcaaae10ae653961af4c128a507aea47c0c1e897ae5f1443bbe7b496685bcf09
products:
  - Salesforce Platform
---
# ExtlRecShrCnct

Represents authentication data to make outbound calls to and inbound calls from an external system to publish events for Partner Connect.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- To see this object, enable Partner Connect or Partner Connect for Vendors. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

## Fields

### CnctName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Name of the connection.

### CnctRole

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** System’s role in the connection.
- **Possible values:**
  - **Partner** — Partner
  - **Vendor** — Vendor

### CnctStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Status of the connection.
- **Possible values:**
  - **Disabled** — Disabled
  - **Enabled** — Enabled
  - **Error** — Error
  - **Pending** — Pending
  - **Unknown** — Unknown

### ExternalClientApplicationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of external client app representing your org’s connection to the external system.

This field is a relationship field.
- **Relationship name:** ExternalClientApplication
- **Relationship type:** relationship
- **Refers to:** [ExternalClientApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalclientapplication.html)

### ExtlSystem

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** ID of the external system.

### NamedCredentialId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the named credential.

This field is a relationship field.
- **Relationship name:** NamedCredential
- **Relationship type:** relationship
- **Refers to:** [NamedCredential](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-namedcredential.html)

