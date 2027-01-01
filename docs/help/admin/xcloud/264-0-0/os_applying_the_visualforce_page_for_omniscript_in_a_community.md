---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a56f2f3cc2f897e1d3b57df4b35f89e32f5ba29bfd289ff4c31a6cc5f730933
title: Apply the Visualforce Page for Omniscript in a Community (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_applying_the_visualforce_page_for_omniscript_in_a_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_applying_the_visualforce_page_for_omniscript_in_a_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8215a0afc2ac549af709e171f44efcd47270f63b182f2830a4114e2d9494dadf
description: "For the managed package runtime, to configure the Visualforce Page for the Omniscript in a Community:"
products:
  - Omnistudio
release: "264"
---
# Apply the Visualforce Page for Omniscript in a Community (Managed Package)

For the managed package runtime, to configure the Visualforce Page for the Omniscript in a Community:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Locate and write down the Namespace prefix of your Salesforce Org. Go to Setup and click **Installed Packages**.
2. To create a Visualforce page, from Setup, click **Develop**, and then click **Pages**, and then click **New**.
3. Paste the sample Apex code into the page, replacing all other code.
    
    - Set **NS** equal to the value collected in Step 1.
    - Set **strObjectType** to the object where the button or link is located.
    - Set **strOmniScriptType** equal to the Type of the Omniscript.
    - Set **strOmniScriptSubType** equal to the SubType of the Omniscript.
    - Set **Language** equal to the Language of the Omniscript.
    
    - Set **Text** equal to any value, as long as it’s the same in both places.
    - Set **verticalMode** to **false** to launch the script in Horizontal Mode.
    - Version 2.5 or prefilling into hidden Steps and Elements only: If you’re using Omnistudio Data Mapper to prefill data into the Omniscript, set **DRBundle** equal to the Data Mapper Interface (Bundle) name. If you aren’t using Data Mapper to prefill data, delete `strPrefillDataRaptorBundle="DRBundle"` from the code.
    
    ```java
    <apex:page standardStylesheets="false" showHeader="false" sidebar="false" docType="html-5.0" >
       <div ng-app="Text" class='vlocity'> 
       <style> .vlocity .vlc-form-group { text-transform: none;} .vlocity .field-lable {text-transform: uppercase;} </style>    
            
          <NS:BusinessProcessComponent 
             strOmniScriptType="ObjectSScriptType"                                                               
             strOmniScriptSubType="ObjectScriptSubType"                                                               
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
4. Click **Save**.