---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd90476dc2c92c853cc3dad36558b47b4cc42d7b69fbd012f00282f88c662af3
title: Modify Omniscript UI Behavior (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_modify_omniscript_ui_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_modify_omniscript_ui_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 974a93bac79e3a3b42a49849da8a17260060be41adb3040c06c1748fee8e6c62
description: For the managed package runtime, this section explains how to modify UI behaviors in an Omniscript.
products:
  - Omnistudio
release: "264"
---
# Modify Omniscript UI Behavior (Managed Package)

For the managed package runtime, this section explains how to modify UI behaviors in an Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Behavior options include:

- Hide or show elements and errors conditionally
- Hide Next and Previous buttons
- Trigger events

- **[Configuring the Cancel Link in an Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_the_cancel_link_in_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Cancel link appears on every Step in an Omniscript. From the Omniscript Designer, in the **Cancel Options** section of the Script Configuration, you can specify the behavior for when a user hits the Cancel link with the Cancel Type and Cancel Source.
- **[Use the Conditional View Property to Conditionally Display Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_using_the_conditional_view_property.htm&release=264.0.0&type=5)**  
    For the managed package runtime, every step, block, or element supports at least one Conditional View. Conditional Views allow you to hide the element or the group of elements contained in a block or step based on certain conditions. Elements contain up to three conditional view options depending on the type of element. For example, an Action outside of a Step doesn’t have a Read-Only option since the action isn’t visible.
- **[Hide Omniscript Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_hide_omniscript_elements.htm&release=264.0.0&type=5)**  
    For the managed package runtime, hide elements and child elements using the Hide property.
- **[Hide the Next and Previous Buttons (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_hide_the_next_and_previous_buttons.htm&release=264.0.0&type=5)**  
    For the managed package runtime, hide a Step's Next and Previous buttons when using auto-advance options or when you do not want the user to navigate steps.
- **[Customize Omniscript Error Messages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_customize_omniscript_error_messages.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the error message handler enables you to replace default error messages from remote apex calls with more user-friendly error messages when errors occur in Omniscript. The Error Messages handler property is available in File elements, Image elements, all Action elements, Omniscript Script Configuration, and Setup.
- **[Display Messages in Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_display_messages_in_omniscripts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, display comments, requirements, and success and warning messaging depending on whether the validate expression returns True or False. Configure the Messaging element after creating an element, such as a formula or aggregate, to display validation messages in the OmniScript. Merge fields are supported in messages.
- **[Enable Confirmation Prompts on Angular Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_enabling_confirmation_prompts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable confirmation prompts for the Angular Omniscript actions on this page. By default, these actions don’t prompt the user to confirm before they’re executed.
- **[Fire Platform Events from Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fire_platform_events_from_omniscripts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, fire Salesforce platform events from the context of an Omniscript.
- **[Set Errors In an Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_errors_in_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, put error or validation messaging on one or more elements in a previous step based on conditions from future steps using the Set Errors action element. Using required fields and Formula/Messaging elements, you can set requirements and conditions on elements only in the current step.
- **[Triggering Lightning Events in Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_triggering_lightning_events_in_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, it is possible to trigger Lightning events from within an Omniscript. For example, you may wish to update an item on a Layout when an Omniscript is completed.