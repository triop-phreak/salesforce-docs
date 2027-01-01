---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5a2f2d2af3fc11632dc7265b63a7b76daf97869016796ddef3047f9e863bf16
title: Configure Omniscript Cancel Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_omniscript_cancel_options_9325.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_omniscript_cancel_options_9325.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6c3a6f375f94ec4421985ef06fcde54f6f1759fada36650887faf2bfc4b0cd5
description: Navigate users to different Salesforce experiences after canceling an Omniscript by configuring cancel options. Omniscript's cancel functionality enables users to cancel an Omniscript from a Step by clicking a cancel link. The cancel link directs the user to a Salesforce experience set in the cancel options.
products:
  - Omnistudio
release: "264"
---
# Configure Omniscript Cancel Options

Navigate users to different Salesforce experiences after canceling an Omniscript by configuring cancel options. Omniscript's cancel functionality enables users to cancel an Omniscript from a Step by clicking a cancel link. The cancel link directs the user to a Salesforce experience set in the cancel options.

Cancel options are built on top of the Navigate Action and use the same Page Reference Types to navigate to different experiences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

Restart Omniscript isn’t supported as a cancel option.

1. From the Omniscript's Setup panel, expand **Cancel Options** and enable users to cancel the Omniscript.
    
    Enabling users to cancel an embedded Omniscript also enables them to cancel the parent Omniscript and any other Omniscripts embedded in the parent. Similarly, enabling users to cancel the parent Omniscript enables them to cancel all embedded Omniscripts. In both cases, a cancel link is included in all parent and child Omniscripts.
2. In **Field Label**, enter the cancel option's display text. The text displays as a clickable link in every Step element.
3. If needed, select the option to show a prompt before canceling the Omniscript, and enter a confirmation message for the prompt.
    
    Users can return to the Omniscript or confirm the cancellation.
4. If needed, select the option to replace the existing entry in the browser history with a Page Reference Type.
    
    Enabling the property prevents users from navigating back to the Omniscript.
5. Determine the Salesforce experience to which the cancel link directs by clicking and selecting a **Page Reference Type**.
    
    For available page reference types, see [Open Other Pages from Omniscripts with the Navigate Action](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action_12710.htm&release=264.0.0&type=5 "To open various Salesforce pages, apps, and resources from Omniscript, use the Navigate element.").
6. For the selected Page Reference Type, enter additional parameters to pass to the experience. For information about Page Reference Types, see [PageReference Types](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_page_reference_type).