---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0057eda2568ed02aadfbbc9edcee7c2f801377b6b730f9d0493c04af84f5bda2
title: Navigate to a Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_a_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_a_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4af87eec10304e14a3bc6877e7267f0a70d3707b9ea8e768e4efed2b65572a7f
description: For the managed package runtime, navigate to Aura components and Lightning web components from an Omniscript by using the Component PageReference Type.
products:
  - Omnistudio
release: "264"
---
# Navigate to a Component (Managed Package)

For the managed package runtime, navigate to Aura components and Lightning web components from an Omniscript by using the Component PageReference Type.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Configure the Navigate Action's additional properties and view alternative page reference types.

1. Set the **PageReference type** property to **Component**.
2. Enter an Aura component name into the **Component Name** field using the format namespace\_\_componentName, where **namespace** is the [namespace](https://help.salesforce.com/s/articleView?id=xcloud.os_viewing_the_namespace_and_version_of_the_omnistudio_vlocity_package.htm&release=264.0.0&type=5 "For the managed package runtime, to check the namespace and version of your Omnistudio for Managed Packages installation.") of your Vlocity package. The vlocityLWCWrapper enables Lightning web components to be URL Addressable. For more information, see [Launch Lightning Web Component URLs with vlocityLWCWrapper (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_lightning_web_component_urls_with_vlocitylwcwrapper.htm&release=264.0.0&type=5 "For the managed package runtime, add the vlocityLWCWrapper to make Lightning web components in a Lightning page URL addressable. Lightning web components are not URL addressable by default. The vlocityLWCWrapper wraps the Lightning web component in a URL addressable aura component."). This field supports Merge fields.
    
    The Aura component must implement the lightning:isUrlAddressable interface. For more information, see [Is Url Addressable](https://developer.salesforce.com/docs/component-library/bundle/lightning:isUrlAddressable/documentation).
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_navigate_component.png)
3. (Optional) Pass parameters by using a URL query string format in the **Target Parameters** property. Parameters must have a c\_\_ prefix. This field supports Merge fields.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_navigate_component_params.png)
4. (Optional) When navigating to a component in a console app, add a Console Tab Icon and a Console Tab Label by setting the **c\_\_tabIcon** and **c\_\_tabLabel** parameters. The c\_\_tabIcon accepts and [SLDS Icon](https://www.lightningdesignsystem.com/icons/) and c\_\_tabLabel accepts plain text. For example, **&c\_\_tabLabel=Custom Label&c\_\_tabIcon=standard:account** renders the console tab shown in this example image.
    
    ![LWC Console Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_consoletab.png)