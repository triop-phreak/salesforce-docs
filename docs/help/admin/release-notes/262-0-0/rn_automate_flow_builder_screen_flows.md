---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44558a567288f58f4cd091d6237e6a7232384bd2d418e6ed15f6186f71df1bd2
title: Screen Flow Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_screen_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_flows.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7f33da21c43f3e2523ebc673d9d605c18e591f6862297771ea0494b3a5e738c
description: Evolve screen flows using natural language. View and access related records from data table lookup columns. Override the styles of more screen flow components.
products:
  - Cross Cloud
release: "262"
---
# Screen Flow Updates

Evolve screen flows using natural language. View and access related records from data table lookup columns. Override the styles of more screen flow components.

- **[Update Screen Flows with Natural Language Prompts (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_update_screen_flows_with_natural_language_prompts.htm&release=262.0.0&type=5)**  
    Iterate quickly on user-facing screen flows and reduce the risk of manual configuration errors. Previously, you could use AI to modify record-triggered, schedule-triggered, external system change-triggered flows, and flows that use connectors as actions. Now, use generative AI to modify your existing screen flows by describing the changes with natural language prompts in the Agentforce panel. Add, remove, or change screen and action elements without manually adjusting logic in Flow Builder.
- **[View Related Record Names and Open the Related Record from Data Table Lookup Columns](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screens_view_related_record_names_and_hyperlink_data_table.htm&release=262.0.0&type=5)**  
    Display a human-readable record name instead of a Salesforce ID at run time when your Data Table column is a lookup field. Additionally, choose to make the related record name a hyperlink that opens the related record in a new browser tab at run time. You can view and navigate to the related record's page without complex workarounds.
- **[Customize Screen Flows with Styling Overrides in More Components](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screens_more_component_styling_options.htm&release=262.0.0&type=5)**  
    Tailor screen flows to your audience with expanded styling options. You can now customize the look and feel of more screen flow components. The new supported components are Action Button, Address, Choice Lookup, Dependent Picklists, Email, Lookup, Name, Phone, Slider, Toggle, and URL.
- **[Add Static Resource Images to Display Text Without Leaving Flow Builder (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screens_find_and_upload_static_resource_images_from_the_display_text.htm&release=262.0.0&type=5)**  
    Seamlessly browse for and upload static resource images directly from within the Display Text component. The Image option, which is now generally available, includes some changes since the beta release. Previously, to add a static resource image, you went to the Static Resources page in Setup to get the names of existing images and then used them in the component. Now, in a streamlined two-step process, you can search for existing images, upload new ones, and add alternate text all from within the screen flow.
- **[Save Screen Space with Radio Button Groups in Screen Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screens_save_screen_space_with_radio_button_groups_in_screen_flows.htm&release=262.0.0&type=5)**  
    Use the new Radio Button Group screen component to present horizontally (desktop) or vertically (mobile devices) stacked choices that are compact and easier to scan. The Radio Button Group component functions like the traditional Radio Buttons component where users select a single option at run time, but their choices appear horizontally or vertically stacked. The horizontal or vertical orientation reduces scrolling and provides a modern alternative to traditional radio buttons, checkboxes, or picklists.
- **[Expose the Flow Runtime Version to Custom Screen Components](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_expose_runtime_api_version.htm&release=262.0.0&type=5)**  
    Control how your custom component for screen flows acts based on the flow runtime version with the new `flowRole` attribute. In your Lightning web component, create a property that has the attribute `flowRole="flowRuntimeApiVersion"`. Then use the value of that property at runtime to execute conditional logic. Retain functionality in older flows while incorporating newer features in the same component.

#### See Also

- [Simplify the User Workflow with the Open a Page Action](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_actions_open_a_page.htm&release=262.0.0&type=5 "Launch Salesforce records or any external URL directly from your flow, including between screen transitions, by adding the Open a Page action. Open related information, such as a newly created opportunity, in a separate tab without requiring users to exit the flow.")
- [Notify Users with the Show Toast Message Action](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_actions_show_toast_message.htm&release=262.0.0&type=5 "Provide immediate feedback by showing non-intrusive status updates or error messages during flow screen transitions. This new declarative action shows a temporary toast message at the top of the viewport to keep your users informed without disrupting their current task. You can also include dynamic linking to Salesforce or an external page. You no longer need to create complex workarounds to communicate success or failure between screens.")
- [Expose Style Settings for Your Custom Flow Screen Components](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screens_styling_hooks.htm&release=262.0.0&type=5 "Let flow authors customize Lightning web components (LWC) by adding styling hooks to your code. The hooks define which properties an author can adjust in Flow Builder, such as colors and dimensions to match branding needs.")