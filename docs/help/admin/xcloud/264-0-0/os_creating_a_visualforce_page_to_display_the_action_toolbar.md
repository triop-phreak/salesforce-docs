---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1849b825c9554e9ca433a2b958b3f60716f127728f3c4bd289d6e8d0ae0b553
title: Create a Visualforce Page to Display the Action Toolbar (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_creating_a_visualforce_page_to_display_the_action_toolbar.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_visualforce_page_to_display_the_action_toolbar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66301862d11264405d475189cb6dd7de3ab15eb134555a619b09c4c154fce68e
description: For the managed package runtime, visualforce Page to Display the Action Toolbar on the Home Page
products:
  - Omnistudio
release: "264"
---
# Create a Visualforce Page to Display the Action Toolbar (Managed Package)

For the managed package runtime, visualforce Page to Display the Action Toolbar on the Home Page

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Setup, click **Develop**, and then click **Visualforce Pages**.
2. Click **New**.
3. Replace the code in the Visualforce Markup section with the following Apex code:
    
    ```
    <apex:page standardController="ObjectName" extensions="NS.VFPageControllerBase" showHeader="false" sidebar="false" docType="html-5.0"> 
       <NS:ActionComponent standardController="{!stdController}"                             
          objType="ObjectName"                            
          style="StyleType"/>      
    </apex:page>
    ```
    
    - NS = Namespace of the installed package.
    - ObjectName = Object that the toolbar launches from. If the ObjectName is a custom object, add the Namespace to the standardController—for example, `vlocity_ins__Policy__c`.
    - StyleType = Style options are Horizontal, Vertical, or Select.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_example.png)

Example Visualforce Page to Display the Action Toolbar on the Home Page

```
<apex:page controller="NS.ActionDisplayController" showHeader="false" sidebar="false" docType="html-5.0">
   <NS:ActionComponent objType="Home"                            
      style="StyleType"/>      
</apex:page>
```

What’s next: To learn how to add a Visualforce component to your Home page, see [Create Custom Home Page Components](https://help.salesforce.com/s/articleView?id=platform.home_page_components_custom_create.htm&type=5&language=en_US).