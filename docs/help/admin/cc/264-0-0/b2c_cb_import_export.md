---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94ee7e7d1c97d05841c254330cd0fc87f6b74a2c33cdaf18af5c35be999142db
title: Import and Export Content Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20133a60280428ba14ea235c8cc5add435a1edeb18192b4e3f686f177f97bed6
description: Use a library XML file to move selected B2C Commerce content blocks between sites, without exporting the whole content library.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import and Export Content Blocks

Use a library XML file to move selected B2C Commerce content blocks between sites, without exporting the whole content library.

A full library export is still available from **Merchant Tools** | **site** | **Content** | **Import & Export**. See [Content and Content Library Folder Object Import and Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_content_and_content_library_folder_object_import_export.htm&release=264.0.0&type=5 "Use the library.xsd schema to import and export content and content libraries.").

## What the Library XML File Contains

A content block export includes each content block that you select and the content inside it. If the selection shares content, the file includes that content only one time.

Business Manager imports the file into the current site's content library. A file for a shared library names that library. A file for a private library doesn't. Import the file on a site assigned to that library.

## Who Can Import and Export

**Enable Import and Export in Page Designer** is on by default. The switch is in the **Page Designer & Content Management** group. To change it, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Feature Switches**. When the switch is off, Business Manager hides Import and Export on the Content Blocks list and the Pages list.

Your role needs write access to the Import & Export Content module. Your role also needs the Manage\_All\_Libraries functional permission in the organization context, or Manage\_Site\_Library in the context of the site.

## How an Import Changes the Library

Business Manager checks the file before it changes the library. On the import panel, the file summary shows the number of content items, errors, and warnings. Business Manager doesn't import a file that has errors. Warnings don't stop the import.

The import mode determines how the file changes objects that have the same ID.

- **Add and update** updates existing objects and creates new ones from the file. Business Manager matches objects by ID.
- **Update existing only** updates existing objects only. This mode doesn't create objects from the file.
- **Replace** deletes existing objects and replaces them with the new ones from the file. The mode shows **Cannot be undone**.
- **Delete** deletes all objects contained in the XML file. The mode shows **Cannot be undone**.

These choices follow the same rules as the library import modes. See [Import Modes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_modes.htm&release=264.0.0&type=5 "The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.").

- **[Export Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_export.htm&release=264.0.0&type=5)**  
    Download selected B2C Commerce content blocks as a library XML file that you can import on another site.
- **[Import Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import.htm&release=264.0.0&type=5)**  
    Add or update B2C Commerce content blocks from a library XML file on the Content Blocks list.