---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03f6a0268102d29e59eecc35ecb6b1ebf257afce418c810a41cd65dd3cab4d52
title: Creating Custom Angular Templates for Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_creating_custom_angular_templates_for_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_creating_custom_angular_templates_for_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c6e63f89fd600552fd5e12ee5280baf0abc8f7201d61ff5017ca374d594b96c
description: For the managed package runtime, Omniscript is built on the AngularJS framework and leverages templates to display different elements and objects. Custom templates saved in Adobe Experience Manager can be used to replace specific instances of elements to tweak how they display and add additional functionality.
products:
  - Omnistudio
release: "264"
---
# Creating Custom Angular Templates for Adobe Experience Manager (Managed Package)

For the managed package runtime, Omniscript is built on the AngularJS framework and leverages templates to display different elements and objects. Custom templates saved in Adobe Experience Manager can be used to replace specific instances of elements to tweak how they display and add additional functionality.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Open CRXDE and navigate to `/apps/vloc/components/global/customTemplates/templates`
2. Right click the customTemplates/templates node and select **Create File** and enter the file information.
3. This file can contain one or more templates as long as each template is within its own set of script tags. Each template must have a unique id that can be referenced by the Omniscript elements. Set the type to **text/ng-template** and save.
4. After creating your template, you need to update or create the index file. Navigate to `/apps/vloc/components/global/customTemplates`
5. If there is no file named **customTemplates.jsp**, create one by copying and renaming **sample\_customTemplates.jsp**, this sample contains a sample call in the correct format.
6. Open **customTemplates.jsp** and for each template file you wish to include, add another <cq:include/> tag with the 'script' property being the relative path to the file from the component's base directory. In this case, it should read as follows:
    
    <%@ include file="/libs/foundation/global.jsp" %>
    
    <%@ page contentType="text/html; charset=utf-8" import="com.day.cq.wcm.api.WCMMode" %>
    
    <%
    
    %><%
    
    %>
    
    <cq:include script="templates/tutorial.html"/>
7. To use the template with an Omniscript, return to your Omniscript in Omniscript Designer and select the element you wish to modify.
8. Scroll down to the input labeled **HTML Template Id** and enter the id of the template you created.
9. Previewing this Omniscript in the Omniscript Designer won't display the change. However, the new template is visible in AEM.