---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99ed8704f046315ee53a8fd4c594c1f92ccc4bb5a3886d31c89a9ab874b97f1e
title: Specify a Resume Link in a Visualforce Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_specify_a_resume_link_in_a_visualforce_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_specify_a_resume_link_in_a_visualforce_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49d8369629bc1d9fa93165f75e12a2be641f4c96d1a9c14d932639e1571a92e8
description: For the managed package runtime, users can create a VisualForce page that specifies the custom URL used for Save and Resume.
products:
  - Omnistudio
release: "264"
---
# Specify a Resume Link in a Visualforce Page (Managed Package)

For the managed package runtime, users can create a VisualForce page that specifies the custom URL used for Save and Resume.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Create a new Visual ForcePage and enter the code below. Replace the FieldAPIName variable with the Field API Name specified under the **Save URL Patterns**. For more information, see [Configure Save Options (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_save_options.htm&release=264.0.0&type=5 "For the managed package runtime, enable your users to save and resume Omniscripts by configuring the save for later functionality.").

```
<apex:page standardStylesheets="false" showHeader="true" standardController="Account" extensions="VFPageControllerBase" sidebar="true" docType="html-5.0" >
<c:OmniScriptInstanceComponent standardController="{!stdController}" resumeFieldName="FieldAPIName"/>
</apex:page>
```