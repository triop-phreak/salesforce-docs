---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ee4eaad6410c79899254b32436a1b298e6c0e7f9560739667c40a824d92f4be
title: Using Site Import/Export for Development Testing in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_site_import_export_for_development_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_site_import_export_for_development_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44f6ea72ac90ac55898a6c9306e3d83fb3779bbcecef1924fc5ee6f029ffd364
description: When multiple developers work on one or more sites, make sure that they all have the same data in their systems. They can use Site Import/Export to set up multiple sandboxes with the same configuration.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Using Site Import/Export for Development Testing in B2C Commerce

When multiple developers work on one or more sites, make sure that they all have the same data in their systems. They can use Site Import/Export to set up multiple sandboxes with the same configuration.

Sometimes, developers want to import some of the data from production into the sandbox. Sometimes, importing all the site information from production isn’t desirable for security or other reasons. For example, a merchant doesn’t want a developer to import customer data for security reasons. In this case, they can use Site Import/Export to export only the portion of the site data that is available.

Site Import/Export is only intended for setting up identical sites (same names and IDs) and the same organization-level data across instances. However, the Business Manager UI also lets you export a subset of the instance data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Import orders during site import on sandboxes. To use this feature, save a file called order.xml in the site's import folder. The file structure must conform to order.xsd. This feature is only available on sandboxes and is intended for (automatic) testing purposes.

1. Log in to Business Manager with an account that has import and export privileges for the site. Administrators can check account privileges by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then selecting **Administration** | **Organization** | **Roles and Permissions**.
2. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site Development** | **Site Import & Export**.
3. In the Export field, enter a name for your export file. Enter a name, not a path.
    
    We recommend that you use the following syntax:
    
    _yyyymmdd_\-_ModuleNames_\-_version_
    
    For example: 20101231-Catalogs-Pricebooks-17-1
4. Check the **Save in the global export directory**box.
5. Check the boxes for data you want to export.
6. In the Export field, click **Export**.
7. Check the Status section of the page for your export process. It includes the name of the export file you provided in parentheses. For example, `Site Export (preferences)` produces a `preferences.zip` file. When the status for your process indicates success, refresh the page. The name of your export file appears in the list of files under the Import section of the page.
8. In the Import section, select your export file and click **Import** to download the file.

If an instance export or backup fails for any reason, the system still generates a .zip file, but appends the suffix "-invalid" to the filename. Salesforce recommends that you establish a mechanism to detect if an invalid file is produced.