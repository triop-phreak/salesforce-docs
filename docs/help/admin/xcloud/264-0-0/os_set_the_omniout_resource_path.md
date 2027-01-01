---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e14287bc7c079f2ce46c112a68d639aa24751655abf9e8dd58bb9c1771d794a3
title: Set the OmniOut Resource Path (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_the_omniout_resource_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_the_omniout_resource_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68e5497c1d2abc9c9b61418d1db4f033ad448eefd977e67d2a9c63bbccdd1a8b
description: For the managed package runtime, load your custom styling resources into your Adobe Experience Manager application by setting the correct resource paths.
products:
  - Omnistudio
release: "264"
---
# Set the OmniOut Resource Path (Managed Package)

For the managed package runtime, load your custom styling resources into your Adobe Experience Manager application by setting the correct resource paths.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

1. Ensure you have run OmniOut in development mode. See [Run OmniOut in Development Mode (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_run_omniout_in_development_mode.htm&release=264.0.0&type=5 "For the managed package runtime, view and test your Omniscript and Flexcard before adding it to your application by running it in development mode. Use a jsForce connection to request data from your org.").
2. Create a Salesforce connection in AEM. [Integrate Salesforce Cloud Services into Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_salesforce_cloud_services_into_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, create a Salesforce connection in Adobe Experience Manager (AEM). The connection setup isn’t part of the Vlocity package.").

1. In VisualStudio, locate and open OmniOut's `./src/index.js` file.
2. In the `./src/index.js` file, uncomment this line:
    
    ```
    import { setSldsResourcesUrl, setNewportResourcesUrl } from 'c/salesforceUtils'
    ```
3. In the same `./src/index.js` file, locate the `setSldsResourcesUrl` function and the `setNewportResourcesUrl` function and uncomment each function.
4. Save your file.

What’s next: [Deploy OmniOut to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_omniout_to_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, add your AEM credentials to OmniOut and deploy it to your AEM server. The deployment adds a Vlocity LWC OmniOut component to AEM. The Vlocity LWC OmniOut component allows you to add your Omniscripts to an AEM page.").