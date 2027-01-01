---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14811e8cc95bc71f06b2cc4acd35d53dedf58035a71954966332a045669db9d1
title: Add Your Omniscript to a Lightning Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_your_omniscript_to_a_lightning_page_19957.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_your_omniscript_to_a_lightning_page_19957.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39f79e524675096ee61b10bc8a1d1c81eb5b61673de9c8bad6562987c034753c
description: In Omnistudio standard runtime, add the standard Omniscript component to a Lightning page after activation.
products:
  - Omnistudio
release: "264"
---
# Add Your Omniscript to a Lightning Page

In Omnistudio standard runtime, add the standard Omniscript component to a Lightning page after activation.

1. In your org, go to **Setup** | **Lightning App Builder** and click **Edit** for an existing Lightning app to open the Lightning App Builder. Or, on a Lightning record page, from the Setup menu, click **Edit Page**.
2. Drag the Omniscript component from the **Standard** section of the Components pane onto the canvas.
    
    When you add the Omniscript component, it pulls in the first active Omniscript. The component shows up on the canvas as a placeholder, and the type and subtype are pre-filled in the dropdown from the first active Omniscript.
3. If the retrieved Omniscript isn’t the script you must use, select another type and subtype option from the dropdown menu.
4. Select a **Theme**.
    
    For example, the Salesforce Lightning Design System (SLDS) or Newport. You can switch themes at any time.
5. For **Display**, choose whether you want the Omniscript to display on the page, or use a button to open the Omniscript.
    
    If you select a button to open Omniscript, you can apply one of the SLDS styles for the button variant.
6. Select the **Language** to use for Omniscript.
    
    Depending on the language you select, you can select either Left to Right or Right to Left for your **Language Direction**.
7. To modify the component's visibility by adding filters, set **Component Visibility**.
    
    See [Dynamic Lightning Pages](https://help.salesforce.com/articleView?id=lightning_page_components_visibility.htm&type=5&language=en_US).
8. To configure activation options, click **Activation**.
    
    See [Activate Your Lightning App Page](https://help.salesforce.com/articleView?id=lightning_page_getting_into_salesforce1.htm&amp;type=5&language=en_US).