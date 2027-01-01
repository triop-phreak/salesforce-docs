---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cde960557878f60d7f1ff061baf462839cdc5b972efb0f2be534465117ddcf57
title: Install the Pardot WordPress Plug-In
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_connectors_wordpress_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_connectors_wordpress_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf953b97e54d05f8b303d35d0dbd0a605dd1bfccd7a433d72dbfc9ef52707b38
description: To connect to WordPress, you need API access and a Wordpress.org admin who can install the plug-in.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Install the Pardot WordPress Plug-In

To connect to WordPress, you need API access and a Wordpress.org admin who can install the plug-in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

Before you start, create a connected application for the plug-in in Salesforce. Save the consumer key and secret field values that are provided during setup. See [Configure Basic Connected App Settings](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&language=en_US).

1. Download the [Pardot WordPress plug-in](http://wordpress.org/extend/plugins/pardot/).
2. Choose a method for adding the plug-in to your site.
    
    In the WordPress admin area, click **Plugins** and then click **Add New**. Search for Pardot. Then, upload pardot-for-wordpress to your /wp-content/plugins directory.
3. Activate the plug-in.
4. In the WordPress admin area, navigate to Settings and click **Pardot Settings**.
5. Enter your business unit ID and the consumer key and secret that you saved when you set up the connected app.
6. Click **Authenticate with Salesforce** and enter your Salesforce username and password.
7. Select a campaign.
8. Save your settings.