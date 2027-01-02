---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52e9f8cf0ec4357ce7459436d565a6eada34f8397547a417b8e554c13e094bb0
title: Turn Product Updates Off or On
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4cb39b8c50c18e9fbece362542185e0536e040541d51f8d0ac446d37310caf60
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Turn Product Updates Off or On

To ensure that you always have the most up-to-date features, security resolutions and corrected issues, Tableau Desktop includes a product update feature. When you start Tableau Desktop, product updates prompts you to download an updated maintenance version of Tableau Desktop, if one exists. The update downloads immediately and then installs when you exit Tableau.

You can also choose to postpone or skip the update. If you do this, you can always check for product updates at any time by selecting Help > Check for Product Updates.

For more information about how to turn product updates off or on, see the [Control Product Updates](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_product_updates_admin.htm) article in the Tableau Desktop and Tableau Prep Deployment Guide.

Note the following:

- The product update installers are downloaded to the Downloads/TableauAutoUpdate folder. If the Downloads folder doesn't exist, the installers are downloaded to the TEMP/TableauAutoUpdate folder.
- Updates are not downloaded and installed on your computer if your Product Maintenance has expired. For more information, see the [Renewing your Licences with Tableau](https://www.tableau.com/en-gb/support/product-renewal-faqs).
- You may not be prompted for product updates. There are a number of reasons why this may be so. For details, see the **Troubleshoot maintenance updates** section in the [Troubleshoot Tableau Desktop Installation](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_troubleshoot.htm) article in the Tableau Desktop and Tableau Prep Deployment Guide.

## Turn off product updates

Product updates is on by default. You can turn off product updates from the Help menu, or on Windows, by running the installer.

### Use the Help menu

Select Help \> Settings and Performance > Enable Automatic Product Updates and clear the tick box.

### Run the installer (Windows only)

To turn off product updates on Windows, run the Tableau Desktop installer, and then click Customise. In the Custom setup dialog box,

1. Clear the Check for Tableau product updates tick box.
2. Click Install.

To turn product updates on again, run the installer, click Customise, and tick the box.

## Administrators control product updates

As an administrator, you can turn product updates off or on for your users. You can also determine the Tableau Desktop version that your users will update to. Rather than having users update to the version of their choice (or choose not to update), you can make sure that your users update to the version you choose. For more information, see the [Control Product Updates](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_product_updates_admin.htm) article in the Tableau Desktop and Tableau Prep Deployment Guide.