---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 386f8a61eab3170aafdb6c597b4c419baac8fd7f284fba8dedb141994f2c4ea3
title: Create a Custom LWC Component for Event Handling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_custom_lwc_component_for_event_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_custom_lwc_component_for_event_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c2eed6772b5734045650c8999c24c29322f8167c7891fcb17b9667f23699626
description: Learn how to define and implement custom actions on line items in Standard CPQ (Configure, Price, Quote) using Lightning Web Components (LWC). This allows users to trigger custom actions on cart line items tailored to business needs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Custom LWC Component for Event Handling

Learn how to define and implement custom actions on line items in Standard CPQ (Configure, Price, Quote) using Lightning Web Components (LWC). This allows users to trigger custom actions on cart line items tailored to business needs.

You can create a custom LWC (e.g., `cpqCartSampleCustomEventHandler`) to handle events triggered by custom actions in the JSON configuration. The component listens for specific events and performs defined actions, such as showing a modal popup

1. Open Visual Studio Code (VSCode) or the LWC Designer.
2. In the designer, select **+LWC** to add a new Lightning Web Component.
    
    Provide a name for the component, such as `cpqCartSampleCustomEventHandler`.
3. Add code to handle the events associated with the custom actions.
    
    ![create a custom LWC component for event handling](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/comms_apply_customization_fourth.png)