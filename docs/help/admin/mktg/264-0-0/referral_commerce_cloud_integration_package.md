---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03c848aff4381dfb6586b16b66443fd7b68f7f41397a957045dd60e1977de7ee
title: Prerequisites for Adding the Cartridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_commerce_cloud_integration_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_commerce_cloud_integration_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2c7ed9383640511a796a6445a0b887fcdc55c52fdb5f9a47a51e980a7cb7519
description: Complete a set of prerequisites on the org that's provided and on your B2C Commerce site before you add the cartridge to your site.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Prerequisites for Adding the Cartridge

Complete a set of prerequisites on the org that's provided and on your B2C Commerce site before you add the cartridge to your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. Reset your security token in the provided org.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)
    
    Important If you aren't able to find Reset Security Token in your personal settings, see [Unable to see the Reset Security Token option](https://help.salesforce.com/s/articleView?id=000386179&type=1&language=en_US).
2. [Create a connected app](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create.htm&language=en_US) named B2C Referral Connector, [enable OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_api_integration.htm&language=en_US) with **Full access** as the OAuth scope.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)
    
    Important After you enable OAuth Setting, select **Enable for Device Flow** to generate the Callback URL.
3. Allow your org to use the legacy OAuth 2.0 user name-password flow. For more information, see [OAuth 2.0 Username-Password Flow for Special Scenarios](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_username_password_flow.htm&language=en_US).

Note the new security token and the consumer key, the consumer secret, and the callback URL of the connected app. You need these details to update the web service credential that's added in your B2C Commerce site by the cartridge.