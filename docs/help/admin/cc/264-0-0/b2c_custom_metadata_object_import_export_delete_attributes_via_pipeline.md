---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05f288393983b81aebd478c48efd44ccc7a729bb9cac7e9a08131d3668e3b2ba
title: Deleting Existing Attribute Definitions via Pipeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_custom_metadata_object_import_export_delete_attributes_via_pipeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_custom_metadata_object_import_export_delete_attributes_via_pipeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c0cb8628bead9750042b5dda1d8f0f3e47ddd4ad1aef656f6e6f168189bd5b8
description: Use the ImportMetaData pipelet input parameter ImportConfiguration to delete attribute definitions or attribute group definitions in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Deleting Existing Attribute Definitions via Pipeline

Use the ImportMetaData pipelet input parameter ImportConfiguration to delete attribute definitions or attribute group definitions in B2C Commerce.

For attribute definitions, use the following:

```
key=cleanupAttributeDefinitions; value=true | false
```

If set to `true`, B2C Commerce deletes existing attribute definitions that aren’t contained in the import file. If not specified or set to `false`, such attribute definitions aren’t deleted.

For attribute definitions, use the following:

```
key=cleanupAttributeGroupDefinitions; value=true | false
```

If set to `true`, B2C Commerce deletes existing attribute group definitions that aren’t contained in the import file. If not specified or set to `false`, attribute group definitions aren’t deleted.

## Site-Specific Attributes

The complex type `CustomAttributeDefinition` supports the `site-specific-flag` attribute. Because you can't change the `site-specific-flag` of system attributes, you can't use this `system-object-flag` with the complex type `SystemAttributeDefinition`.