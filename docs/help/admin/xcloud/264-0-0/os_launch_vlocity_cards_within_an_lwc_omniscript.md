---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19823d205529355c2c263a03f3e35caf3feaa6c1fe8bfaef27e22a9a5ae2e78c
title: Launch Vlocity Cards within an LWC Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_vlocity_cards_within_an_lwc_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_vlocity_cards_within_an_lwc_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3193a77bf3013bbc5594e5623bb7f937d52071ae85cc91bfaa561239f849c2ce
description: For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.
products:
  - Omnistudio
release: "264"
---
# Launch Vlocity Cards within an LWC Omniscript (Managed Package)

For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Render a Vlocity Card Lightning Web Component in an Omniscript by using the [Custom LWC Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_custom_lwc_element.htm&release=264.0.0&type=5 "For the managed package runtime, add a custom Lightning web component that does not extend an Omniscript element component to an Omniscript using the Custom LWC element.").

To add a Vlocity Card to an LWC Omniscript:

1. Ensure your Vlocity Card is LWC enabled and includes Omniscript support. For more information on including Omniscript support, see [Creating an LWC Card Layout (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_an_lwc_card_layout.htm&release=264.0.0&type=5 "For the managed package runtime, create an LWC card layout to enable Vlocity Lightning web components.").
2. In an LWC enabled Omniscript, drag the Custom LWC element into a Step. For information on creating an LWC Omniscript, see [Create an LWC Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_lwc_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, create an LWC Omniscript to use custom Lightning web components and functionality exclusive to LWC Omniscripts.").
3. In the Custom LWC's **Lightning Web Component Name** property, enter the name of the Vlocity Card Component.
4. Save and Activate the Script.
5. Preview the Omniscript.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    LWC Omniscripts using custom Lightning web components must be active to preview the Omniscript.