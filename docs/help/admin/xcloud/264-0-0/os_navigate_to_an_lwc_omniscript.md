---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eecff122070e2ec5e26e8533615069161210f841a5131c4f37a768a642649b4f
title: Navigate to an Omniscript by Using a pageReference Type in Omnistudio for Managed Packages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_an_lwc_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_an_lwc_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c37c651d1ad57f7aaa94ddce8798bc21b492ae55b9cd5e4a79e3da67a069231
description: For the managed package runtime, when the Managed Package Runtime setting is enabled, navigate to an Omniscript by using the Vlocity Omniscript pageReference type. Omniscripts on Experience Cloud site pages must be accessed by using the Community Named Page pageReference type.
products:
  - Omnistudio
release: "264"
---
# Navigate to an Omniscript by Using a pageReference Type in Omnistudio for Managed Packages (Managed Package)

For the managed package runtime, when the Managed Package Runtime setting is enabled, navigate to an Omniscript by using the Vlocity Omniscript pageReference type. Omniscripts on Experience Cloud site pages must be accessed by using the Community Named Page pageReference type.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Configure the Navigate Action's additional properties and view alternative pageReference types. For more information, see [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.").

1. Enter the name of the Omniscript with a prefix of c: in the LWC Omniscript field. The Omniscript's Type, SubType, and Language define the name of the Omniscript, using the syntax typeSubTypeLanguage. For example, an Omniscript with the properties Type=myType, SubType=Example, and Language=English appears as a component using the syntax myTypeExampleEnglish.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_navigate_lwc_omniscript.png)
2. Select an Omniscript Layout.
3. (Optional) For OmniScriptPrefill, pass parameters by using a URL query string format. Parameters must have a c\_\_ prefix. This field supports Merge fields.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_navigate_omniscript_prefill.png)
4. (Optional) When navigating to an Omniscript in a console app, add a Console Tab Icon and a Console Tab Label by setting the c\_\_tabIcon and c\_\_tabLabel parameters. The c\_\_tabIcon accepts an [SLDS Icon](https://www.lightningdesignsystem.com/icons/), and c\_\_tabLabel accepts plain text. For example, **&c\_\_tabLabel=Custom Label&c\_\_tabIcon=standard:account** renders a console tab named Custom Label.
    
    ![LWC Console Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_consoletab.png)