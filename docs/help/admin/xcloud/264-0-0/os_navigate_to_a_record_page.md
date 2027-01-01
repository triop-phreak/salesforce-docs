---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ad9934e9671baec77427811e08adc33eb2e8fbdb349ab9d4d0618881a5c0c32
title: Navigate to a Record Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_a_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_a_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 678f3d6a4d4a9931cdfd8da8f770fe45f9cf5e1d7df4f9fc30b76875e4775359
description: For the managed package runtime, navigate from an Omniscript to a Record page by using Navigate Action's Record PageReference Type.
products:
  - Omnistudio
release: "264"
---
# Navigate to a Record Page (Managed Package)

For the managed package runtime, navigate from an Omniscript to a Record page by using Navigate Action's Record PageReference Type.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Configure the Navigate Action's additional properties and view alternative page reference types. For more information, see [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.").

1. Set the **PageReference type** property to **Record**.
2. Enter a recordId into the **Record Id** field. This field supports Merge fields.
3. Click the **Action** property and select an Action to invoke.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Clone and Edit actions open a modal dialogue.
4. (Optional) Enter the API name of the object into the **Object API Name** field. Custom objects from a managed package require a namespace prefix using the syntax NS\_\_APIName, where **NS** is the namespace prefix of the object. This field supports Merge fields.