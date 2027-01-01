---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa359fb7b6904594afe4626e1bc86008535a0c82bf426062f0b61ba9b5522200
title: Delete Existing Attribute Definitions and Attribute Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_custom_metadata_object_import_export_delete_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_custom_metadata_object_import_export_delete_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a087eddc2f639d92475c575553c2ccb70e04beb1e89165246230e7517b05093b
description: Delete a custom objects attribute definitions and attribute groups using an import file in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delete Existing Attribute Definitions and Attribute Groups

Delete a custom objects attribute definitions and attribute groups using an import file in B2C Commerce.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning The import file must contain all definitions that you want to use. B2C Commerce removes any definitions currently stored but not included in the import file, and they aren’t available after import. If the import file validation or the import fails, nothing is deleted.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site Development** | **Import/Export**.
2. In the Import/Export page, in the Meta Data section, click **Import**.
3. Select the file to import.
4. To use this feature, check the **Delete existing attribute definitions and attribute groups not contained in the import file** box.
    
    For custom and system object types that the import file specifies, this updates all existing custom attribute definitions and custom attribute groups before removing the definitions and groups not specified in the import file. The option is useful if you want to replace all your existing attribute and group definitions with what your import file defines and remove obsolete groups and definitions.