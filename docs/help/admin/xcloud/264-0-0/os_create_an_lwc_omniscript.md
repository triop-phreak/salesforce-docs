---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08eebc7a2e71c2acf37e7d47e45ba0b3d56cce2514bd1ef69d590403d0c9081e
title: Create an LWC Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_lwc_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_lwc_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8424416671d47d542770f987732a974a2711960cccf2d02f3d0f6fb370018d2
description: For the managed package runtime, create an LWC Omniscript to use custom Lightning web components and functionality exclusive to LWC Omniscripts.
products:
  - Omnistudio
release: "264"
---
# Create an LWC Omniscript (Managed Package)

For the managed package runtime, create an LWC Omniscript to use custom Lightning web components and functionality exclusive to LWC Omniscripts.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

It’s possible to switch an Omniscript to either an LWC Omniscript or an Angular Omniscript at any time. However, Angular Omniscripts and LWC Omniscripts don’t support the same elements and functionalities.

1. From the Omniscript's Script Configuration, add a Type, Subtype, and Language.
    
    In the Vlocity Insurance and Health Summer '19-Winter '20 and Vlocity CME Fall '19-Winter '20 releases, the Omniscript's type must begin with a lowercase letter. You can’t use case-sensitivity to define a type's unique name if another Omniscript with the same type exists. For example, if you have an Angular Omniscript with an existing type named Test, you can’t create an LWC Omniscript with a type named test.The type limitation occurs because Type is stored in a Salesforce picklist, and Salesforce picklists store values without case sensitivity.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    The combined Type, SubType, and Language mustn't exceed 60 characters.
2. Select **Enable LWC**.
3. Save the Omniscript by clicking **Save**.
4. Drag supported elements into the structure panel. LWC compatible elements display a Lightning icon in the Available Components panel of an Omniscript.
5. Click the LWC Preview tab to deploy the Lightning web component.
6. (Optional) Create custom Lightning web components for Omniscript.