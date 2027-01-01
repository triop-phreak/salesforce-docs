---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e56a93bb3574c85b86968da558d304df12a290ae099f1275eaa787034841012e
title: Manually Run Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_manually_running_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_manually_running_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aebdb68169a9abf0f3d96da61814497bd5cbada084e7d3ed4e66a21891bcfbb
description: Import and export individual files in Business Manager without a scheduled job, such as during development or for one-time loads.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manually Run Import/Export in B2C Commerce

Import and export individual files in Business Manager without a scheduled job, such as during development or for one-time loads.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

#### See Also

- [Import Modes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_modes.htm&release=264.0.0&type=5 "The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.")
- [File Formats in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_file_formats.htm&release=264.0.0&type=5 "B2C Commerce accepts only XML import files that conform to the B2C Commerce schema files. B2C Commerce no longer supports preprocessing comma-separated value (CSV) files.")
- [Automate Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_import_export.htm&release=264.0.0&type=5 "Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule.")

## Import a File Manually

1. Create an import file that follows the B2C Commerce schema file for your object type.
2. Open the Import & Export page for the type of object you want to import.
    
    For the Business Manager path for each object, see the [Import and Export Object Cheatsheet in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_object_cheatsheet.htm&release=264.0.0&type=5 "Learn about and access B2C Commerce object type-specific import and export capabilities.").
3. To upload the file to the instance, in the Import and Export Files section, click **Upload**.
    
    The Upload Import Files page appears.
4. Next to **Upload File**, click **Browse**, select the file, and click **Upload**.
    
    The file appears in the Manage Import Files section.
5. Return to the Import & Export page, and for the object you want to import, click **Import**.
6. On the \[Object\] Import - Select File page, select the file and click **Next**.
    
    Business Manager validates the file and shows an analysis of it.
7. Review the validation results, and click **Next**.
    
    Before you continue, confirm that Business Manager recognized the expected information.
    
    The \[Object\] Import - Start Import page appears.
8. In the Import Mode section, select the import mode.
9. **Optional:** To delete all catalog content first, under Import Options, select **Delete all catalog content, e.g., products, categories, and recommendations, prior to the actual import**.
    
    This option is available only for catalog imports. It also deletes attributes that you added in Business Manager. Don't use it on production instances. See [Removing Outdated Objects in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_removing_outdated_objects.htm&release=264.0.0&type=5 "We recommend a DELETE feed to remove outdated objects from a B2C Commerce instance. A DELETE feed lists the objects to remove, and you import it in DELETE mode. This method works for all object types and keeps data that you enrich in Business Manager. Other methods depend on the object type and on whether you enrich backend data in Business Manager.").
10. Click **Import**.

## Export a File Manually

1. In B2C Commerce Business Manager, open the Import & Export page for the type of object you want to export.
    
    For the Business Manager path for each object, see the [Import and Export Object Cheatsheet in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_object_cheatsheet.htm&release=264.0.0&type=5 "Learn about and access B2C Commerce object type-specific import and export capabilities.").
2. For the object you want to export, click **Export**.
3. Enter a name for the export file, and finish the export.
    
    The export page differs by object. For example, for a catalog, click **Export Entire Catalog** or **Export Specific Products**. For other objects, such as coupons, click **Next** and then **Finish**.
4. In the Import and Export Files section, click **Download**, and then click the file name to download it.