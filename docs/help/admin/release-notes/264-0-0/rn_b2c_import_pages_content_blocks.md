---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0af2f6c58bdb3fb48a638210a83ff8a0d609ea841927ac96485fbebc573822f6
title: Import and Export Content Blocks and Page Designer Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_import_pages_content_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_import_pages_content_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce1fcb2226f127eab7f617bafe923c570f485a4de69699ad906f5bcb933428e4
description: Export copies of selected content blocks or Page Designer pages to a library XML file, and then import the file into another site. Business Manager checks the file before it changes the library. Select whether the import adds and updates content, updates existing content only, replaces it, or deletes it.
products:
  - Cross Cloud
release: "264"
---
# Import and Export Content Blocks and Page Designer Pages

Export copies of selected content blocks or Page Designer pages to a library XML file, and then import the file into another site. Business Manager checks the file before it changes the library. Select whether the import adds and updates content, updates existing content only, replaces it, or deletes it.

**Where:** This change applies to B2C Commerce.

**Who:** This feature is available to users with write access to the Import & Export Content module and either the `Manage_All_Libraries` functional permission or the `Manage_Site_Library` functional permission.

**How:** The **Enable Import and Export in Page Designer** switch is on by default, in the **Page Designer & Content Management** group. When the switch is off, **Import** and **Export** are hidden on the Pages list and the Content Blocks list.

To import pages, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/app_launcher_icon.png), and then select **Merchant Tools** | **site** | **Content** | **Pages**. Next to **New**, click **More Actions**, and then select **Import**. To import content blocks, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/app_launcher_icon.png), and then select **Merchant Tools** | **site** | **Content** | **Content Blocks**. Click **More Options**, and then select **Import**. Add a library XML file and select an import mode. **Add and update** is selected by default. **Replace** and **Delete** show **Cannot be undone** and require confirmation.

An exported file includes the selected page or content blocks and the content inside them. Shared content is included one time. A page file doesn't include other pages that the page links to.

#### See Also

- [_Salesforce Help_: Import and Export Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import_export.htm&language=en_US)
- [_Salesforce Help_: Import Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_import_page.htm&language=en_US)
- [_Salesforce Help_: Import Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import.htm&language=en_US)