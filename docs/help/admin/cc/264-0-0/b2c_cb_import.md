---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 810aed0dcb7e9d22e4cd71f8d45e57710c09887c416ad5ea01401e9f4ee3a4b1
title: Import Content Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3befd9facd4401cddb3a1b216e3ecab0daa092c146069c8df42d5b1c213c878e
description: Add or update B2C Commerce content blocks from a library XML file on the Content Blocks list.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Content Blocks

Add or update B2C Commerce content blocks from a library XML file on the Content Blocks list.

Import and export are available for your role. See [Import and Export Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import_export.htm&release=264.0.0&type=5 "Use a library XML file to move selected B2C Commerce content blocks between sites, without exporting the whole content library.").

Use a library XML file, such as a file from [Export Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_export.htm&release=264.0.0&type=5 "Download selected B2C Commerce content blocks as a library XML file that you can import on another site."). The file uses the content library assigned to this site.

To add those content blocks to this site's library, import the file from the Content Blocks list. Business Manager checks the file before it changes the library. Business Manager doesn't import a file that has errors.

1. Click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Blocks**.
2. Click **More Options**, and then select **Import**. **More Options** is next to **New**. When Business Manager doesn't show **New**, **More Options** is next to **Go to Page Designer**.
3. Add a library XML file.
    
    Drag the file onto the panel, or click **Upload**. The file name ends in `.xml`, and it can't include `..`, `/`, or `\`.
    
    The file summary shows how many content items are in the file, and any errors or warnings. The content item count doesn't include folders. The panel lists up to 100 errors and up to 100 warnings. When the summary says **Review errors before import**, click **Download Error Report** for the full list, correct the file, and upload it again. Business Manager hides **Import File** until the file has no errors. When the summary says **Ready to import**, or the file has warnings and no errors, continue. Warnings don't stop the import.
4. Under **Choose import mode**, select how the file changes objects that have the same ID. Business Manager selects **Add and update** by default. **Choose import mode** appears when the file has no errors.
    - **Add and update** updates existing objects and creates new ones from the file. Business Manager matches objects by ID.
    - **Update existing only** updates existing objects only. This mode doesn't create objects from the file.
    - **Replace** deletes existing objects and replaces them with the new ones from the file. The mode shows **Cannot be undone**.
    - **Delete** deletes all objects contained in the XML file. The mode shows **Cannot be undone**.
5. Click **Import File**.
    
    For **Replace**, click **Replace** in the Replace content window. For **Delete**, click **Delete** in the Delete content window.
    
    The panel reports **Content items imported** and a count, or **The import did not complete**. **Past imports** lists the files from this browser session and clears when the session ends.