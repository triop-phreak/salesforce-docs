---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e654d4044527551d201b2a38c2e9e8e6c66b07902a5d6ecc62dd1b02a34d2748
title: Screen Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_screen.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1e0f2334b1bcc796cb70d31f55f899ea1941e5c53a0678748aedc318e0e6b9e
description: Collect information from or display information to a user who runs the flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Screen Element

Collect information from or display information to a user who runs the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

See the Screen element in action in [Use an Online Form to Create a Record Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_use_online_form_create_record.htm&release=264.0.0&type=5 "Create a screen flow that collects information about a new opportunity and then automatically creates an opportunity record. For example, on customer calls, your reps scramble to capture notes about customer interest in new products. They often use sticky notes, which are hard to read or get lost. Create an online form embedded on the case record page so they can quickly capture and confirm basic information. When they submit the form, the screen flow creates a new opportunity on the Account record that’s related to the case.") and [Create and Cancel Return Requests Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_manage_returns.htm&release=264.0.0&type=5 "This example helps reps manage return requests in one place. They can track why customers are returning products, keep product problem photos with each request, and cancel requests customers no longer want.").

## Screen Properties

When you don’t have a screen component or record field selected, the properties pane shows the entire screen.

- Configure Frame—Control whether the header and footer are displayed for this screen. These options are supported only in Lightning runtime. If you hide the footer, use a custom screen component to let the user navigate between screens.
- Control Navigation—Deselect the navigation options that you want to disable for this screen. By default, navigation options appear as buttons in the screen footer. The Next action is available when an element is in the flow after the screen. The Finish action is available when the screen is the last element in the flow. The Previous action is available when a screen is before this screen. The Pause action is available when **Let users pause flows** is enabled in your org’s Process Automation settings.
    
    For example, a flow prompts a user to enter information and uses that information to get a Contact record. If no matching contact is found, the flow displays a screen to tell the user to go back and try again.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)
    
    Tip
    
    - If you hide the footer but want to let the user navigate between screens, expose the actions with Lightning components.
    - If a data element precedes the screen element, such as Update Records, or an action, such as Post to Chatter, deselect **Previous**.
    - To force the flow user to go back, such as to correct an earlier input, deselect **Next or Finish**.
    
    If the Pause action is enabled:
    
    - Use **Pause Confirmation Message** to tell the user where to resume the flow. For the components that list a user’s paused flows, see [Viewing Paused Flow Interviews](https://help.salesforce.com/s/articleView?id=platform.flow_pause_cmp.htm&release=264.0.0&type=5 "You can view paused flow interviews on the Home page, the navigation menu in the Salesforce mobile app, or in the Automation app. You can resume paused flow interviews with a single click.").
    - Customize the flow’s [interview label](https://help.salesforce.com/s/articleView?id=platform.flow_ref_properties.htm&release=264.0.0&type=5 "A flow version’s properties consist of its label, description, interview label, and type. These properties drive the field values that appear on the flow’s detail page.").
    - In your org’s Process Automation settings, enable **Let users pause flows**.
- Provide Help—Give your users more context for this screen. The text you enter is available in an info bubble in the screen’s header. If you hide the header but want to expose the help text, use a custom screen component.

## Screen Components

The Components tab contains all the standard input components, standard display components, and custom components that are available for the screen. Click and drag a component to add it to the screen.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip If you have many custom components, enter text in the search field to find the one you need. You can access third-party custom components on AppExchange using the button at the bottom of the pane.

## Record Fields

Build screen flows faster by adding your existing Salesforce record fields directly from the Fields tab. When you add a record field to a flow screen, the field’s name, data type, help text, requiredness, and existing values are automatically configured for you. To add a record field, select or create a record variable, then click and drag a field to add it to the screen.

#### See Also

- [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.")
- [Build Rich Screens with Custom Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_build_extend_lc_screen.htm&release=264.0.0&type=5 "Use screen components to unlock the look, feel, and functionality of your flow screens.")
- [Move and Connect Elements to Change a Flow Route](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_route_add.htm&release=264.0.0&type=5 "Identify which elements the flow runs and in what order by connecting the elements on your canvas together. To change the run order, move elements and add or remove connectors.")
- [Process Automation Settings](https://help.salesforce.com/s/articleView?id=platform.automation_about_settings.htm&release=264.0.0&type=5 "Salesforce provides various settings for platform automation to help customize and streamline business processes.")
- [Standard Flow Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp.htm&release=264.0.0&type=5 "Salesforce provides several standard screen components that extend the types of input fields available in screens.")