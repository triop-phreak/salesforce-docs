---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ae0195b8e448b8a91a57c55d7fc4074d6dee1f7f134e82b5d4f83c9fce79f4c
title: Collect B2C Commerce Shopper Agent Analytics for SFRA Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcf82d4d6573cf267870be6c9ed177848d80bb30eeca1ef51c004f95aac53730
description: Track the revenue and orders attributed to your B2C Shopper Agent on your Storefront Reference Architecture (SFRA) storefront. Compare metrics with and without Shopper Agent involvement on the Home, Sales, Products, and Promotions pages. These metrics help you estimate the agent’s return on investment.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Collect B2C Commerce Shopper Agent Analytics for SFRA Storefronts

Track the revenue and orders attributed to your B2C Shopper Agent on your Storefront Reference Architecture (SFRA) storefront. Compare metrics with and without Shopper Agent involvement on the Home, Sales, Products, and Promotions pages. These metrics help you estimate the agent’s return on investment.

1. If you’re testing on a non-production instance, set up Reports & Dashboards.
    
    Non-production instances include on-demand sandboxes (ODS), development instances, staging instances, and production instances in designated test realms that aren’t serving live traffic.
    
    1. Turn on **Enable Reports & Dashboards Data Tracking**.
        
        After you turn on the feature switch, wait up to 2 hours for provisioning to complete. See [Reports & Dashboard FAQ](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards_faqs.htm&release=264.0.0&type=5 "This topic applies to B2C Commerce Reports & Dashboards. Use this FAQ for a quick look at how to use The B2C Commerce Reports & Dashboards app. For more detailed information, Salesforce recommends that you reference the Reports & Dashboards documentation.") and [Set Feature Switches in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&release=264.0.0&type=5 "Salesforce B2C Commerce keeps certain new features turned off by default, to prevent disruption to your existing sites. Use feature switches, sometimes called feature toggles, to turn on new features only when your site is ready.").
    2. Open **Reports & Dashboards** from the non-production instance.
        
        See [Non-production Instance](https://ccac.stg.analytics.commercecloud.salesforce.com).
2. In GitHub, configure the Agentforce Commerce Client.
    1. Go to the [Salesforce CommerceCloud](https://github.com/SalesforceCommerceCloud/) repository and install or redeploy the latest `plugin_commerce_client` cartridge. See [Cartridges](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-cartridges.html).
    2. If you customized the cartridge, save a copy of your changes before you redeploy. After you redeploy, reapply your customizations.
3. In Business Manager, view Agent Assistance metrics in the dashboard.
    1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Reports & Dashboards**.
    2. Open the Filters panel.
    3. To see agent-assisted data, under Agent Assistance, select **Shopper Agent**. To see data not related to the Shopper Agent, select **No Shopper Agent**. If you don’t select an option, the dashboard shows both.
    4. Click **Apply**.
        
        Data can take up to 2 hours to appear on the dashboard.
        
        ![View Agent Assistance metrics in the dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_agent_analytics.png)

#### See Also

- [Reports and Dashboards for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards.htm&language=en_US)
- [Set the Dashboard Filters](https://help.salesforce.com/s/articleView?id=cc.b2c_set_dashboard_filters.htm&language=en_US)
- [Shopper Agent Setup for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_sfra_cartridge_container.htm&language=en_US)
- [_B2C Commerce Developer Guide_: Agentforce Commerce Client Overview](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/agentforce-commerce-client-overview.html)