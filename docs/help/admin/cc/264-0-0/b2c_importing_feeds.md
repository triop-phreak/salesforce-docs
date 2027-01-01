---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a387224dba6976d122e796f70c23afcbe5453870c8f69f03d8e8a2a4e87f9a6
title: Import Feeds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_importing_feeds.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_importing_feeds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9064c51725dc0821d48fc83e2256106e5f3357d28ca04ab14fe8168bf10afaf0
description: To import active data into other B2C Commerce instances, upload it in the production instance and then import it into another instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Feeds

To import active data into other B2C Commerce instances, upload it in the production instance and then import it into another instance.

To import a feed, you must have first created a feed definition and a feed file.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important You can't import files created through active data export. The active data export files contain more data than can be imported through feeds.

Before importing, make sure that:

- **Active Data tracking is enabled** for your site.
- **Products exist in PalDB.** Make sure products have PalDB entries (created through customer activity when tracking is enabled) before importing custom attributes.

You can also automate the feed import.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning

**Data Loss Risk:** Active Data feed imports use REPLACE mode. Attributes not included in your feed file are permanently deleted. Always verify that your feed file contains all attributes you want to retain.

For more information, see [Import Modes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_modes.htm&release=264.0.0&type=5 "The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.").

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Online Marketing** | **Active Data** | **Import & Export**.
2. On the Import & Export page, click **Upload**.
    
    You can't import a file into the Salesforce B2C Commerce database without first uploading it.
3. Locate the file using the Browse button and then click **Upload.**
4. On the Manage Import Files page, click **<< Back**.
5. On the Active Data Import & Export page, click **Import**.
6. On the Active Data Import - Select File page, select the file you want to import and click **Next**.
7. On the Active Data Import - Validate File page, if the validation finishes successfully, the Import File Content section appears beneath the Validation Status section.
    
    Periodically click **refresh**to see if the validation has finished. Click the link on the page, not the refresh function of your browser.
    
    If you have errors or your file doesn't validate correctly, the page shows logging information to help you fix your file. If you need additional information, click the **Administration** | **Site Development** | **Development Setup** | **Log Files** link to view the log files.
8. Click **Import**.
    
    When your file has imported, the Import page opens with the results of the import listed.

Sometimes your file can import with data errors, as indicated in the Status column of the dialog. To view these errors, click the file name link.

To confirm that your data has imported successfully, check your active data attributes.