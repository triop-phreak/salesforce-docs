---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 038e974e2513e0fa1120f1471d353c1dff04b2844bcd1d4c4f4ea0cb584832f2
title: Using Right-To-Left Languages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_using_right_to_left_languages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_using_right_to_left_languages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b7c4430541c43e26dea4a31075abf2ece08fa4d1c85841668becf1bfb92acf6
description: For the managed package runtime, Vlocity supports right-to-left languages using the Lightning Player and via_core implemented in a separate ".rtl.css" file.
products:
  - Omnistudio
release: "264"
---
# Using Right-To-Left Languages (Managed Package)

For the managed package runtime, Vlocity supports right-to-left languages using the Lightning Player and via\_core implemented in a separate ".rtl.css" file.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

If you would like to implement the right-to-left functionality in your pages, add the following method in your Visualforce page Apex Controller:

`global Boolean isLanguageRTL {get{return ApplicationUtilities.isLanguageRTL();}set;}`

Add the following in your Visualforce page to include the **rtl sheet**:

`<apex:stylesheet value="{!IF(isLanguageRTL, URLFOR($Resource.slds, '/assets/styles/salesforce-lightning-design-system-vf.rtl.min.css'), URLFOR($Resource.slds, '/assets/styles/salesforce-lightning-design-system-vf.min.css'))}"/>`

If your page does not include the Salesforce header or footer, you'll need to wrap it in your own HTML tags with the dir="rtl" set. Please see the example below:

`<apex:page docType="html-5.0" applyHtmlTag="false" showHeader="false" sidebar="false" standardStylesheets="false" controller="CardCanvasController" ><html xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" dir="{!IF(isLanguageRTL, 'rtl', 'ltr')}">...</html></apex:page>`