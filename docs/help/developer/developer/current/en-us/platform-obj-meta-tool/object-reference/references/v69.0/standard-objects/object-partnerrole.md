---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90710c66115062ec4f1ae06b7b7dea4c538cea0d54cc9707abf9144042316212
title: PartnerRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-partnerrole.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6008dc4c10f533b964272967f87cdef2afe9ece3e4c03bf44d2bd2176b4fa11b
products:
  - Salesforce Platform
---
# PartnerRole

Represents a role for an account Partner, such as consultant, supplier, and so on.

## Version

Introduced in API version 3.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Introduced:** API version 36.0
- **Description:** Uniquely identifies a picklist value so it can be retrieved without using an id or master label.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Master label for this partner role value. This display value is the internal label that does not get translated. Limit: 255 characters.

### ReverseRole

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the reverse role that corresponds to this partner role. For example, if the role is “subcontractor,” then the reverse role might be “general contractor.” In the user interface, assigning a partner role to an account creates a reverse partner relationship so that both accounts list the other as a partner.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the partner role picklist. These numbers are not guaranteed to be sequential, as some previous partner role values might have been deleted.

## Usage

This object represents a value in the partner role picklist. In the user interface, the partner role picklist provides additional information about the role of a Partner, such as their corresponding reverse role. Query this object to retrieve the set of values in the partner role picklist, and then use that information while processing PartnerRole records to determine more information about a given partner role. For example, the application could determine the reverse role of a given Partner `Role` value and the value of the `ReverseRole` property in the associated PartnerRole object.

