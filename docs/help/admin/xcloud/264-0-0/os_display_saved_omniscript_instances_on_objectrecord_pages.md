---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b24c65114b0edce7873e455a8423b375fab88fcbb4ac99647299ab96ee6e73
title: Display Saved Omniscript Instances on ObjectRecord Pages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_display_saved_omniscript_instances_on_objectrecord_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_display_saved_omniscript_instances_on_objectrecord_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0ee2ce4cd63157c12c4dd77848c4001cf14497b05a62c9ff5e5cbf7f5383818
description: For the managed package runtime, display saved Omniscript instances on an object record page by creating a Visualforce page and adding the component to the object's layout.
products:
  - Omnistudio
release: "264"
---
# Display Saved Omniscript Instances on ObjectRecord Pages (Managed Package)

For the managed package runtime, display saved Omniscript instances on an object record page by creating a Visualforce page and adding the component to the object's layout.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Create a new Visualforce page.
2. Copy and paste the following code into a new Visualforce page.
    
    ```
    <apex:page standardStylesheets="false" showHeader="true" standardController="ObjectName" extensions="NS.VFPageControllerBase" sidebar="true" docType="html-5.0" >
    
    <NS:OmniScriptInstanceComponent standardController="{!stdController}"/>
    
    </apex:page>
    ```
3. Replace these variables in the code with the appropriate values:
    
    - **ObjectName** Enter the API name of the standard or custom object.
    - **NS** : Enter the Namespace of the package. See [Viewing the Namespace and Package Version of Omnistudio for Managed Packages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_viewing_the_namespace_and_version_of_the_omnistudio_vlocity_package.htm&release=264.0.0&type=5 "For the managed package runtime, to check the namespace and version of your Omnistudio for Managed Packages installation.").