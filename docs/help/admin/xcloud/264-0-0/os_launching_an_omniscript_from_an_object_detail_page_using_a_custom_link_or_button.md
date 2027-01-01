---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29c1bb03e240bc7f808b7f5be8e9909d1615d94bfb2cc7ec1e9ebfa4ac120fe6
title: Launch an Omniscript From an Object Detail Page Using a Custom Link (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launching_an_omniscript_from_an_object_detail_page_using_a_custom_link_or_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_omniscript_from_an_object_detail_page_using_a_custom_link_or_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efd5eff41643cd072e4843e8c9f537224fcdd91baa985b53bcf97f25c3befeef
description: For the managed package runtime, to configure a custom link to launch an Omniscript from an object detail page, create a Visualforce page, then create the custom link and add it to the object's layout.
products:
  - Omnistudio
release: "264"
---
# Launch an Omniscript From an Object Detail Page Using a Custom Link (Managed Package)

For the managed package runtime, to configure a custom link to launch an Omniscript from an object detail page, create a Visualforce page, then create the custom link and add it to the object's layout.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Setup, enter Visual in the Quick Find box, then select **Visualforce Pages**.
2. Write down the **Namespace Prefix** of the pages listed.
3. Click **New**.
4. Paste this Apex code into the page, replacing all other code.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    ```
    <apex:page standardStylesheets="false" showHeader="true" sidebar="true" 
    standardController="ObjectType" extensions="namespace.VFPageControllerBase" docType="html-5.0" >
    <apex:includeScript value="/support/console/42.0/integration.js"/>
       <div ng-app="Text" class='vlocity'> 
          <a ng-if="!isSforce" ng-href="/{!currentRecord['Id']}" ><i class="fa fa-caret-left">
          </i>{!$Label.namespace__NewBackTo} {!sParentObjectLabel} {!$Label.namespace__DetailLC}</a> 
          <a ng-if="isSforce" href="javascript:sforce.one.navigateToURL('/{!currentRecord['Id']}')">
          <i class="fa fa-caret-left"></i>{!$Label.namespace__NewBackTo} {!sParentObjectLabel} 
             {!$Label.namespace__DetailLC}</a> 
          <hr/>
          <namespace:BusinessProcessComponent standardController="{!stdController}"
             strOmniScriptType="OmniScriptType"
             strOmniScriptSubType="OmniScriptSubType"
             strOmniScriptLang="Language"
             strPrefillDataRaptorBundle="DRBundle"
             verticalMode="true"  
             /> 
          <script type="text/javascript">
             var modules = ['vlocity-business-process'];
             var myModule = angular.module('Text', modules);
          </script>
       </div>
    </apex:page>
    ```
    
    - Set all six instances of **namespace** equal to the value collected in Step 2.
    - Set **ObjectType** to the object where the button or link is located.
    - Set **OmniScriptType** equal to the Type of the Omniscript.
    - Set **OmniScriptSubType** equal to the SubType of the Omniscript.
    - Set **Language** equal to the Language of the Omniscript.
    - Set **Text** equal to any value, as long as it’s the same in both places.
    - Set **verticalMode** to "false" to launch the script in Horizontal Mode.
    - Prefilling into hidden Steps and Elements only: If you’re using Omnistudio Data Mapper to pre-fill data into the Omniscript, set **DRBundle** equal to the Data Mapper Interface (Bundle) name. If you aren’t using Data Mapper to prefill data, delete `strPrefillDataRaptorBundle="DRBundle"` from the code.
    - Click **Save**.
5. To add a button or link to an object detail page:
    1. From Setup, click **Object Manager**.
    2. Click the object you specified as the **ObjectType**.
    3. Click **Buttons, Links, and Actions**.
    4. Click **New Button or Link**.
    5. Enter a **Name** for the button or link.
    6. Select a **Display Type** of **Detail Page Link**.
    7. For **Behavior**, select **Display in existing window without sidebar or header**.
    8. For **Content Source**, select **Visualforce Page** and then select the page that you created.
    9. Click **Save**.
    10. Click **Page Layouts**, then click the **Page Layout Name** link.
    11. In the palette, click **Custom Link**.
    12. Drag the link you created from the palette into the **Custom Links** section of the layout.
    13. Click the Section Properties icon, check **Detail Page**, and click **OK**.
    14. Click **Save**.