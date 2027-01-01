---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d5fbc3077ad25175b18a5999b3565e7b349520c4d992c7ff5ce1772da6aa4e2
title: Launching Multi-Language Angular Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launching_multi_language_angular_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launching_multi_language_angular_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c4cd650c6cd86f55d7bd034dba1f6fb2848090cd0d46eca4560541ce1567336
description: For the managed package runtime, by default, a multi-language Angular Omniscript uses the language configured for the user who is running the script. To specify the language in which a script is run, use a Salesforce-supported language code.
products:
  - Omnistudio
release: "264"
---
# Launching Multi-Language Angular Omniscripts (Managed Package)

For the managed package runtime, by default, a multi-language Angular Omniscript uses the language configured for the user who is running the script. To specify the language in which a script is run, use a Salesforce-supported language code.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When launching an Omniscript using a URL, you can specify the language setting in the LanguageCode parameter. For example:

https://MyDomainName--c.vf.force.com/apex/myorg\_\_OmniScriptUniversalPage?LanguageCode=zh\_CN&OmniScriptLang=Multi-Language...

To launch a multi-language Omniscript from a VisualForce page, include the following line in the header:

```
language="{!$CurrentPage.parameters.LanguageCode}"
```

If the Omniscript includes elements that use custom templates that use custom labels, you can enable the translation of the custom labels by declaring them in the Visualforce page that launches the Omniscript and using specific syntax in the custom templates. To declare the labels on the VisualForce page, map them in the `script` section as shown in the following example:

```
<apex:page standardStylesheets="false" showHeader="false" sidebar="false" docType="html-5.0"  language="{
!$CurrentPage.parameters.LanguageCode}">
    <div class="vlocity via-slds via-omni" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" ng-app="NewOmniScript">
        <c:BusinessProcessComponent strOmniScriptType="Jun"
            strOmniScriptSubType="Multi-lang"
            strOmniScriptLang="Multi-Language"
            previewMode="{!$CurrentPage.parameters.previewEmbedded}"
            verticalMode="{!$CurrentPage.parameters.verticalMode}"
            strOmniScriptId="{!$CurrentPage.parameters.designerPreviewId}"
            scriptLayout="lightning"/>
        <script type="text/javascript">
            var modules = ['vlocity-business-process'];
            var myModule = angular.module('NewOmniScript', modules);
            customLabels.custom1 = "customLabel1}";
            customLabels.custom2 = "customLabel3}";
            customLabels.custom3 = "customLabel3}";
[...]
        </script>
    </div>
    <c:VFActionFunction /> 
</apex:page>
```

In the custom templates that display the custom labels, use the following syntax to refer to them: `{{::customLabels.custom1}}`

To launch a multi-language OmniForm from an Integration Procedure and specify the language dynamically, create a key/value pair in the OmniForm action's Remote Options settings list as follows:

- ```
    Key: LanguageCode
    ```
- ```
    Value: %LanguageCode%
    ```