---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e796cf439c970e460da1cdb9745038c0613c80541b1b077eacd211b50daa96e0
title: Using Omniscript with Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_using_omniscript_with_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_using_omniscript_with_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e2bb00bdeba23169fcd9134f5abe7b081fcad42d067c422f5545919f3811b19
description: For the managed package runtime, Adobe Experience Manager is a web deployment option for Omniscript. AEM can be useful for keeping your Omniscripts in line with your organization's designs and implementing custom elements and behaviors for use across Omniscripts presented by your AEM Instance.
products:
  - Omnistudio
release: "264"
---
# Using Omniscript with Adobe Experience Manager (Managed Package)

For the managed package runtime, Adobe Experience Manager is a web deployment option for Omniscript. AEM can be useful for keeping your Omniscripts in line with your organization's designs and implementing custom elements and behaviors for use across Omniscripts presented by your AEM Instance.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Setting Up and Configuring Adobe Experience Manager to use with Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_setting_up_and_configuring_adobe_experience_manager_to_use_with_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Omniscript can be deployed to the web using Adobe Experience Manager.
- **[Connecting Salesforce Cloud Services with Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_connecting_salesforce_cloud_services_with_adobe_experience_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after setting up and configuring Adobe Experience Manager to use with Omniscript, connect AEM to Salesforce.
- **[Adding a Local Omniscript Definition to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_local_omniscript_definition_to_adobe_experience_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to obtain a local definition of an Omniscript and store it in Adobe Experience Manager the Omniscript JSON must be saved and stored locally before being loaded into Adobe Experience Manager.
- **[Add Omniscript to a Page in Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_omniscript_to_a_page_in_adobe_experience_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to use Omniscript as a paragraph component in Adobe Experience Manager, it is first necessary to ensure that the Omniscript page exists in Salesforce or a locally defined Omniscript has been added to Adobe Experience Manager. Once the Omniscript is confirmed in Salesforce or locally defined, you can create a page in AEM that uses Omniscript.
- **[Reference Local Assets in Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_referencing_local_assets_in_adobe_experience_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, asset references must be made manually while building an Omniscript. Learn how to add local asset references to radio or multi-select elements.
- **[Creating Custom Angular Templates for Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_custom_angular_templates_for_adobe_experience_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Omniscript is built on the AngularJS framework and leverages templates to display different elements and objects. Custom templates saved in Adobe Experience Manager can be used to replace specific instances of elements to tweak how they display and add additional functionality.
- **[Creating Custom JavaScript and CSS for Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_custom_javascript_and_css_for_adobe_experience_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, in Adobe Experience Manager, client-side code such as stylesheets and JavaScript are handled by a system of Client Libraries. To simplify customization, we have included a clientlib that is loaded by the Omniscript components. This removes the need for customers to create and manage custom Omniscript components manually for instance-wide customizations. This clientlib can be found at **/apps/vloc/clientlibs/ooutCustom**.