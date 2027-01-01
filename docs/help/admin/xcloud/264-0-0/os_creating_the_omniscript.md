---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d76b3e3082a4834156901effd405cd34bfb03fa19dab5e0a25a3a90ea1deb04
title: Creating the Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_creating_the_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_creating_the_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c2effc68ab2456fc5f5376bd894685d029465c36e281b81bf7f15d82b5a0fb1
description: For the managed package runtime, understand how to create an Omniscript by using the Vlocity Omniscript Designer tab.
products:
  - Omnistudio
release: "264"
---
# Creating the Omniscript (Managed Package)

For the managed package runtime, understand how to create an Omniscript by using the Vlocity Omniscript Designer tab.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Beginning with Vlocity Insurance and Health Summer '19, Omniscripts enable the use of Lightning Web Components. For more information, see [Lightning Web Component Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_lwc_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, LWC Omniscripts enable you to enhance an existing Omniscript element or add custom functionality to the Omniscript by using custom Lightning web components.").

1. From the Vlocity Omniscript Designer tab, click **New**.
2. In the **Script Configuration** section, specify a **Name**, a **Type** that begins with a lowercase letter, a **SubType**, and a **Language** for the new script.
    
    Salesforce combines these fields to determine a unique identifier for the Omniscript.
    
    There can be only one active Omniscript or Integration Procedure per Type, SubType, and Language. Make sure that each active Omniscript has a unique SubType. We recommend that you keep track of Omniscripts by using logical naming conventions. For example, an Omniscript that creates a new Contact might use the naming convention Type=Contact and SubType=New.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    The combined Type, SubType, and Language mustn't exceed 60 characters.
3. To make this Omniscript available for use in other Omniscripts, click **Reusable?**.
4. Click **Save**.

What’s next: After saving the script, see [Create the Script Structure (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_script_structure_1.htm&release=264.0.0&type=5 "For the managed package runtime, create the logic that executes when the script runs, by building a hierarchical structure of Actions and Steps.").