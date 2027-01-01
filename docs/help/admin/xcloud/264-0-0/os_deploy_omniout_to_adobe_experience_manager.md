---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96a1b94e342493f496a6ce69419f24b65bfeec213f8882895c1996fb6559726d
title: Deploy OmniOut to Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploy_omniout_to_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_omniout_to_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8e16dbc090520c9b32e97fc7fc28f614a214e70ac4d6be227fb445c44684cde
description: For the managed package runtime, add your AEM credentials to OmniOut and deploy it to your AEM server. The deployment adds a Vlocity LWC OmniOut component to AEM. The Vlocity LWC OmniOut component allows you to add your Omniscripts to an AEM page.
products:
  - Omnistudio
release: "264"
---
# Deploy OmniOut to Adobe Experience Manager (Managed Package)

For the managed package runtime, add your AEM credentials to OmniOut and deploy it to your AEM server. The deployment adds a Vlocity LWC OmniOut component to AEM. The Vlocity LWC OmniOut component allows you to add your Omniscripts to an AEM page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

1. Create a Connected App. See [Create a Connected App for OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_connected_app_for_omniout.htm&release=264.0.0&type=5 "For the managed package runtime, enable the external connection to interact with Salesforce by configuring a Connected App in Salesforce. Create a Connected App to make external calls from OmniOut. Connected Apps provide OmniOut with an access token that enables proxies and login authentication to work.")
2. Create a Salesforce Connection in AEM. See [Integrate Salesforce Cloud Services into Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_salesforce_cloud_services_into_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, create a Salesforce connection in Adobe Experience Manager (AEM). The connection setup isn’t part of the Vlocity package.").
3. Set your CSS resources path. See [Set the OmniOut Resource Path (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_the_omniout_resource_path.htm&release=264.0.0&type=5 "For the managed package runtime, load your custom styling resources into your Adobe Experience Manager application by setting the correct resource paths.").
4. Locate and copy your AEM server username, password, host, and port.

1. In VisualStudio, open the OmniOut resource and locate the `./aem.ui.apps/pom.xml` file.
2. In the `./aem.ui.apps/pom.xml` file, enter your AEM server username, password, host, and port in these tags:
    
    - `<crx.host></crx.host>`: Enter your AEM server host.
    - `<crx.port></crx.port>`: Enter your AEM server port.
    - `<crx.username></crx.username>`: Enter your AEM server username.
    - `<crx.password></crx.password>`: Enter your AEM server password.
    - `<publish.crx.host></publish.crx.host>`: Enter your AEM server host.
    - `<publsh.crx.port></publish.crx.port>`: Enter your AEM server port.
    - `<publish.crx.username></publish.crx.username>`: Enter your AEM server username.
    - `<publish.crx.password></publish.crx.password>`: Enter your AEM server password.
    
    Example Syntax: `<crx.port>4502</crx.port>`
3. Deploy the application by running this command:
    
    ```
    npm run deploy:aem:clean:full
    ```

What’s next: [Add the Vlocity LWC OmniOut Component to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_the_vlocity_lwc_omniout_component_to_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, launch Omniscripts from an AEM page by adding the Vlocity LWC OmniOut Component. The Vlocity LWC OmniOut component hosts the Omniscript and uses the Salesforce Cloud Services configuration to make calls to Salesforce.").