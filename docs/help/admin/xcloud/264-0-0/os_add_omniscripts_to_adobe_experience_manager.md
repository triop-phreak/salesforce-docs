---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fbbea9608dba7db857057e804f75a56fb0bcc5f721dea78558fb52c4ab3b761
title: Add Omniscripts to Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_omniscripts_to_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_omniscripts_to_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d1bca1cc344ede141dbc0b7e67c93e574da77cead058e903f27da3a10969d79
description: For the managed package runtime, add Omniscripts to Adobe Experience Manager using OmniOut. Omniscripts hosted in AEM require a Salesforce connection to send data between servers.
products:
  - Omnistudio
release: "264"
---
# Add Omniscripts to Adobe Experience Manager (Managed Package)

For the managed package runtime, add Omniscripts to Adobe Experience Manager using OmniOut. Omniscripts hosted in AEM require a Salesforce connection to send data between servers.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

1. Learn about OmniOut. See [OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniout.htm&release=264.0.0&type=5 "For the managed package runtime, run LWC Omniscripts and Flexcards off-platform on third-party websites with OmniOut for Omniscripts and OmniOut for Flexcards. Display Omniscripts and Flexcards and connect to Salesforce from a content management system's (CMS) external website. Run an Omniscript or Flexcard on your external site by adding the component to the OmniOut project, integrating OmniOut into your application, and deploying your application to your CMS.").
2. Test your Omniscripts in OmniOut's development mode. See [Run OmniOut in Development Mode (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_run_omniout_in_development_mode.htm&release=264.0.0&type=5 "For the managed package runtime, view and test your Omniscript and Flexcard before adding it to your application by running it in development mode. Use a jsForce connection to request data from your org.").

1. Create a Salesforce connection in AEM. See [Integrate Salesforce Cloud Services into Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_salesforce_cloud_services_into_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, create a Salesforce connection in Adobe Experience Manager (AEM). The connection setup isn’t part of the Vlocity package.").
2. Set resource paths in OmniOut to load Lightning and Newport styles into your app. See [Set the OmniOut Resource Path (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_the_omniout_resource_path.htm&release=264.0.0&type=5 "For the managed package runtime, load your custom styling resources into your Adobe Experience Manager application by setting the correct resource paths.").
3. Deploy OmniOut to AEM. See [Deploy OmniOut to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_omniout_to_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, add your AEM credentials to OmniOut and deploy it to your AEM server. The deployment adds a Vlocity LWC OmniOut component to AEM. The Vlocity LWC OmniOut component allows you to add your Omniscripts to an AEM page.").
4. Add the OmniOut component to an AEM page. See [Add the Vlocity LWC OmniOut Component to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_the_vlocity_lwc_omniout_component_to_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, launch Omniscripts from an AEM page by adding the Vlocity LWC OmniOut Component. The Vlocity LWC OmniOut component hosts the Omniscript and uses the Salesforce Cloud Services configuration to make calls to Salesforce.").

- **[Integrate Salesforce Cloud Services into Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_salesforce_cloud_services_into_adobe_experience_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create a Salesforce connection in Adobe Experience Manager (AEM). The connection setup isn’t part of the Vlocity package.
- **[Set the OmniOut Resource Path (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_the_omniout_resource_path.htm&release=264.0.0&type=5)**  
    For the managed package runtime, load your custom styling resources into your Adobe Experience Manager application by setting the correct resource paths.
- **[Deploy OmniOut to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_omniout_to_adobe_experience_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add your AEM credentials to OmniOut and deploy it to your AEM server. The deployment adds a Vlocity LWC OmniOut component to AEM. The Vlocity LWC OmniOut component allows you to add your Omniscripts to an AEM page.
- **[Add the Vlocity LWC OmniOut Component to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_the_vlocity_lwc_omniout_component_to_adobe_experience_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, launch Omniscripts from an AEM page by adding the Vlocity LWC OmniOut Component. The Vlocity LWC OmniOut component hosts the Omniscript and uses the Salesforce Cloud Services configuration to make calls to Salesforce.