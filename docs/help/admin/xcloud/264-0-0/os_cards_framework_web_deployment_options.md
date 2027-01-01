---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e246543ffd890c35b083de22f26c429215d3333b94ba73551f7e577a2e3f0688
title: Cards Framework Web Deployment Options (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_cards_framework_web_deployment_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_web_deployment_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32030b58c116c82b6067de78c788042c93803498da819a41d626c887b0f30069
description: For the managed package runtime, you can deploy Omnistudio for Managed Packages components, including Omniscripts and Cards Framework components, outside of Salesforce. This type of deployment is also called off-platform. You can use these components in an external server with or without an active connection to a Salesforce org. You can deploy components to a Heroku web server or to Adobe Enterprise Manager.
products:
  - Omnistudio
release: "264"
---
# Cards Framework Web Deployment Options (Managed Package)

For the managed package runtime, you can deploy Omnistudio for Managed Packages components, including Omniscripts and Cards Framework components, outside of Salesforce. This type of deployment is also called off-platform. You can use these components in an external server with or without an active connection to a Salesforce org. You can deploy components to a Heroku web server or to Adobe Enterprise Manager.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Keep in mind that certain features require a connection. Be mindful of API usage, as every call costs an API hit to your org. Use data pack side-loading and batch calls to reduce hits.

- **[Deploying the Cards Framework to a Heroku Web Server (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploying_the_cards_framework_to_a_heroku_web_server.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this topic assumes you have a Heroku server deployed and know how to upload resources to it using development tools such as FTP and Git. It also assumes that you understand AngularJS and HTML5.
- **[Adding a Vlocity Card Component to an AEM Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_vlocity_card_component_to_an_aem_page.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to add a Vlocity Card Component (VCC) to a page in Adobe Experience Manager (AEM) page:
- **[Hosting Vlocity Templates On An External Server (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_hosting_vlocity_templates_on_an_external_server.htm&release=264.0.0&type=5)**  
    For the managed package runtime, host Vlocity Templates on external servers.