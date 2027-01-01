---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7aa42c0d9678b0b2d774084b7c669379f6ffe4c4f0b1e366f4cd3173f8c972b6
title: Import and Export Price Books in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_importing_and_exporting_price_books.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_importing_and_exporting_price_books.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d94665283aa0214648619b14eeef91735d0a1d9c877a29571501a39e1e4eee6
description: Import a price book as either an editable or a read-only price book. A read-only price book takes less time to import but you can't edit it in Business Manager. The default is editable.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import and Export Price Books in B2C Commerce

Import a price book as either an editable or a read-only price book. A read-only price book takes less time to import but you can't edit it in Business Manager. The default is editable.

A read-only price book ID can appear in only one `pricebook` element in the XML file. When you import prices into a read-only price book and the same price book ID appears in multiple `pricebook` elements, only the price entries in the last matching `pricebook` element are imported. This behavior applies to the merge, replace, and update import modes.

1. Importing a read-only price book requires enabling the global preference. You can change the preference later to import an editable price book. To use read-only price books, contact your Salesforce admin to enable the High Scale Price Books feature.
    1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Import & Export**.
    2. Select **Import All Price Books as Read-Only**.
2. To import a price book
    1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Import & Export**.
    2. In the price books section, click **Import**.
    3. Select one or more price books and click **Next**.
    4. Click **Import**.
    5. When the validation finishes, click **Next**.
    6. Select the import mode.
        
        If you're replacing an editable price book with an optimized price book, select **REPLACE**. In general, when importing an optimized price book, we recommend using REPLACE for the fastest import times and fewest import failures.
    7. Click **Import**. The status appears at the bottom of the page. Refresh until you see Success.
3. To export a price book
    1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Import & Export**.
    2. In the price books section, click **Export**.
    3. Select the price books and click **Next**.
    4. Specify whether you want to export search results or only the selected price books.
    5. Enter a name for your exported file.
    6. Click **Export**. The status appears at the bottom of the page. Refresh until you see Success.