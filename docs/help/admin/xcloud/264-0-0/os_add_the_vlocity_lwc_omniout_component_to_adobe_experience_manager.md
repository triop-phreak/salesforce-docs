---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd2d0c2b2fce2a80790ced3cb22164d051e783b89fb22b0f5acc32f283802d7f
title: Add the Vlocity LWC OmniOut Component to Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_the_vlocity_lwc_omniout_component_to_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_the_vlocity_lwc_omniout_component_to_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8191f0d5bb34083dc0ff7e30cca409c08fe2eab65266d95be3824824a27f628c
description: For the managed package runtime, launch Omniscripts from an AEM page by adding the Vlocity LWC OmniOut Component. The Vlocity LWC OmniOut component hosts the Omniscript and uses the Salesforce Cloud Services configuration to make calls to Salesforce.
products:
  - Omnistudio
release: "264"
---
# Add the Vlocity LWC OmniOut Component to Adobe Experience Manager (Managed Package)

For the managed package runtime, launch Omniscripts from an AEM page by adding the Vlocity LWC OmniOut Component. The Vlocity LWC OmniOut component hosts the Omniscript and uses the Salesforce Cloud Services configuration to make calls to Salesforce.

Before you begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. [Set the OmniOut Resource Path (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_the_omniout_resource_path.htm&release=264.0.0&type=5 "For the managed package runtime, load your custom styling resources into your Adobe Experience Manager application by setting the correct resource paths.").
2. [Integrate Salesforce Cloud Services into Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_salesforce_cloud_services_into_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, create a Salesforce connection in Adobe Experience Manager (AEM). The connection setup isn’t part of the Vlocity package.").
3. [Deploy OmniOut to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_omniout_to_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, add your AEM credentials to OmniOut and deploy it to your AEM server. The deployment adds a Vlocity LWC OmniOut component to AEM. The Vlocity LWC OmniOut component allows you to add your Omniscripts to an AEM page.").

To add the Vlocity Lightning Web OmniOut component to Adobe Experience Manager:

1. From an AEM page, click the **+** symbol to add a component.
    
    A window opens with a list of components.
2. Select the **Vlocity LWC OmniOut** component.
3. From the component, click the configure icon, a wrench symbol, to open the component's Edit Dialog.
4. From the Vlocity LWC OmniOut **Edit Dialog**, configure these Vlocity LWC OmniOut component options:
    
    1. In **Configuration**, select the Salesforce cloud connection that connects your Salesforce Connected App.
    2. In **Namespace**, enter the namespace of your Vlocity package.
    3. In **LWC Element Name**, enter the name of your Omniscript using the component tag name without brackets.
        
        For example, if your Omniscript had these properties:
        
        - **Type**: doc
        - **SubType**: Test
        - **Language**: English
        
        The correct syntax to use is `vlocityomniscript-doc-test-english`.
    4. In **Layout**, select the Lightning or Newport design system.
    5. (Optional) In **Prefill Attribute**, enter serialized JSON data to prefill elements.
    6. (Optional) In **Google Maps API Key**, enter a Google Maps API Key if one is used in your Omniscript.
    7. (Optional) Check **Use Proxy** if your application is using a proxy to connect to your Salesforce instance.
    8. (Optional) In **Proxy URL**, enter your proxy URL.
    9. (Optional) Check **Use Local Definition** to use the local Omniscript definition. The component can’t be verified if the Omniscript is active in your Salesforce org.
    10. (Optional) Check **Load SLDS Resources** to load SLDS styles, images, and icons into your Omniscript. This option is required if you use File or Image in your Omniscript.
    11. (Optional) Check **Load Newport Resources** to load Newport styles into your Omniscript.
    12. (Optional) Check **Load PDF Resources** if you’re using a PDF Action in your Omniscript.
5. Save your component and publish your AEM application.
6. Test your AEM application and run the Omniscript.