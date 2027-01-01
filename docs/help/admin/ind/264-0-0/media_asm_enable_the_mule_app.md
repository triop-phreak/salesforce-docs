---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b96b6833f8c5f14007dbd97251790edeb719bee7fd55aec2543332f3292d7a12
title: Enable the MuleSoft Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_enable_the_mule_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_mule_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 523673a2e4c3a7f8b2274fbb76b8823f3296d3a6be4d3fea08c4c27e500f3a1b
description: After you have created the MuleSoft Custom Setting, enable the MuleSoft Application in your Advertising Sales Management org.
products:
  - Media
release: "264"
---
# Enable the MuleSoft Application

After you have created the MuleSoft Custom Setting, enable the MuleSoft Application in your Advertising Sales Management org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From **Setup**, in the Quick Find box, enter **Integrations Setup** and select it.
    
    If you've enabled the isMediaOn-TV custom setting, then the first time you navigate to Integrations Setup, you're prompted to connect to MuleSoft.
2. Click **Connect to MuleSoft**.
3. Select your MuleSoft Server and then click **Next**.
4. Choose whether to use user credentials or a connected app to connect to MuleSoft, then click **Next**.
5. After your MuleSoft Instance is connected, you see a list of available assets. To enable an asset, click **Enable**.
6. Select the Business Group and environment, and specify a name for your application.
7. Click **Next**.
8. In the Authenticate connection to External System screen, select **None**, and then click **Enable**.
    
    The Mule endpoint is secured, the application is deployed and a URL is generated. This process also creates two setup named credentials. One named credential is to connect to the MuleSoft instance, while the other is for the application.