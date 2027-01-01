---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70c502b00de7266196781fcd2ce16b8df27a982d97fa3b170e4218c0dac1acf1
title: Navigate to an Object Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_an_object_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_an_object_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f282b2102ab43e9c003f752864cd353d98bf58133d0538a64596c864ca4b6f6
description: For the managed package runtime, navigate from an Omniscript to an Object page by using the Navigate Action's Object PageReference Type.
products:
  - Omnistudio
release: "264"
---
# Navigate to an Object Page (Managed Package)

For the managed package runtime, navigate from an Omniscript to an Object page by using the Navigate Action's Object PageReference Type.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Configure the Navigate Action's additional properties and view alternative page reference types. For more information, see [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.").

1. Set the **PageReference type** property to **Object**.
2. Enter the API name of the object into the **Object API Name** field. Custom objects from a managed package require a namespace prefix using the syntax NS\_\_APIName, where **NS** is the namespace prefix of the object. This field supports Merge fields.
3. Click the **Action** property and select an Action to invoke.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    The New action opens a modal dialogue.
4. (Optional) Enter the Id of the Object page into the **Filter Name** field. Filter Name defaults to Recent. This field supports Merge fields.