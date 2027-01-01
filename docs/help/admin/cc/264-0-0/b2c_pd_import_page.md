---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 032554d6ff9c3e4351bbee15d89830283ac26f93bc2f0724e74c34f6a3ac6d1b
title: Import Page Designer Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pd_import_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pd_import_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 931632e3cf684380ae1dac4d56c1a82dd36a8d239d662d923266c33c2f7ab0eb
description: Add or update B2C Commerce Page Designer pages from a library XML file on the Pages list.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Page Designer Pages

Add or update B2C Commerce Page Designer pages from a library XML file on the Pages list.

Import and export are available for your role. See [Import and Export Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import_export.htm&release=264.0.0&type=5 "Use a library XML file to move selected B2C Commerce content blocks between sites, without exporting the whole content library.").

Use a library XML file, such as a file from [Export a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_export_page.htm&release=264.0.0&type=5 "Download one B2C Commerce Page Designer page, and the content on that page, as a library XML file."). The file uses the content library assigned to this site.

To add that content to this site's library, import the file from the Pages list. Business Manager checks the file before it changes the library. Business Manager doesn't import a file that has errors.

1. Click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Pages**.
2. Next to **New**, click **More Actions**, and then select **Import**.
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