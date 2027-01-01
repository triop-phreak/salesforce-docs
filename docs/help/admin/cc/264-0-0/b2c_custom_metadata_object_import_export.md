---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee21655d36e827ded8abb6c0ead63f41ecd541f8aabc4e449ef35d50a28e96d3
title: Custom Metadata Object Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_custom_metadata_object_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_custom_metadata_object_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ce5fb2ca9f40afbde8238df9b1d465daa4997a2c49f068d89f8309d0fa9d115
description: When using the system meta data import functionality, the entire definition is replaced. For example, suppose you have a custom group with three attribute groups and you want to add another attribute group to make four attribute groups. In this case, specify all four attribute group definitions in the import file.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Custom Metadata Object Import/Export in B2C Commerce

When using the system meta data import functionality, the entire definition is replaced. For example, suppose you have a custom group with three attribute groups and you want to add another attribute group to make four attribute groups. In this case, specify all four attribute group definitions in the import file.

This section describes the elements in the metadata.xsd and considerations when creating values for them.

The `custom-attribute-definitions`, `attribute-definitions`, and `attribute-definition` elements use the `complexType.CustomAttributeDefinition` type, which allows you to set the `externally-managed-flag` and `externally-defined-flag`. However, you can only import the `externally-managed-flag` and `externally-defined-flag` elements via the ImportCatalog; they don't import if you do the import manually in Business Manager.

_Granularity:_ organization's custom object type definitions.

## Business Manager Import Location

**Administration** | **Site Development** | **Import & Export**

## Pipelets

ExportMetaData

_Granularity:_ organization's custom object type definitions