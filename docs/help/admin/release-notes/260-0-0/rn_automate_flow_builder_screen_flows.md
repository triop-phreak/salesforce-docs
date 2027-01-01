---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a0dfc3a92b048783e980fa68ca822fbb7721e5e94db2fb5db0399f478e499db
title: Screen Flow Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_builder_screen_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_flows.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66bd696afdb11ee4b5dcc9b8ae988e23b95974b2a0dbdd6804f2dea779e11fa0
description: Sort and edit records in the Data Table component at runtime. Customize screen flows with component-level style overrides. Add colorful, a11y-compliant text to your screens with the new Message component. Streamline document-based screen flows with the File Preview component. Visualize and track progress with the Kanban Board component (beta).
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Screen Flow Updates

Sort and edit records in the Data Table component at runtime. Customize screen flows with component-level style overrides. Add colorful, a11y-compliant text to your screens with the new Message component. Streamline document-based screen flows with the File Preview component. Visualize and track progress with the Kanban Board component (beta).

- **[Organize Data Table Records with Column Sorting at Runtime](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_sort_data_table.htm&release=260&type=5)**  
    Enable users to organize their view of records directly in the flow screen. By clicking column headers, users can sort records alphabetically or numerically at runtime. Previously, the Data Table component displayed records in a fixed order, requiring users to scan manually to find what they needed.
- **[Edit Records Directly in the Data Table at Runtime](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_edit_data_table.htm&release=260&type=5)**  
    Configure the Data Table component of a screen flow to support record editing at runtime. Previously read-only, the Data Table component now lets users modify values for specific field types. Confirmed changes are stored in the editedRows output parameter, making it easy to update records in Salesforce.
- **[Tailor Screen Flows to Your Audience with Component-Level Styling Overrides](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_component_style_overrides.htm&release=260&type=5)**  
    Deliver a personalized screen flow experience to your customers. Customize a variety of style properties for your screen flows, like background color, border color, border weight, border radius, text color, buttons, and more. Any styling changes you set override your org or Experience Cloud site’s default theme.
- **[Add Visually Distinct and Accessible Messages to Screen Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_message_component.htm&release=260&type=5)**  
    With the new Message screen component, you can add an eye-catching a11y-compliant message to a screen to show information, a success, an error, or a warning.
- **[Visualize and Track Record Progress with Kanban Boards in Screen Flows (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_kanban_board.htm&release=260&type=5)**  
    Use the new Kanban Board component to show records as cards in columns that represent workflow stages, without custom Lightning implementations. Your users gain instant visibility into record progress and record details without leaving the flow. The Kanban Board is read-only, so users can’t drag cards between stages at run time.
- **[Preview Files Natively in Screen Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_extend_file_preview.htm&release=260&type=5)**  
    Eliminate friction in document-based processes by enabling your users to review file content directly within a screen flow. The new File Preview screen component removes the requirement to download files externally, ensuring more streamlined document review and approval workflows.
- **[Find and Select Flow Resources More Easily in Screen Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_enhanced_resource_selection.htm&release=260&type=5)**  
    Flow Builder extends the enhanced resource selection experience to screen elements. For example, improved grouping makes it easier for you to find the resources that you need, user-friendly labels are shown instead of API names, tooltips with descriptions are available so you know more about what resource you’re selecting, and the search experience allows for nested searches with breadcrumbs to keep track of where you are.
- **[Open Screen Flows in Lightning Experience with a URL (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_flow_urls.htm&release=260&type=5)**  
    Launch screen flows in Lightning Experience and Lightning console apps with a new standardized URL format. Opening flows in Lightning has several benefits, such as faster performance, keeping your users in Lightning console apps, and providing a more consistent browser experience. You can also pass information into your flow through its URL. The new URL format also supports the Salesforce Cosmos theme, and flow local actions.

#### See Also

- [_Release Notes_: Compare Screen Flow Versions to Track Changes More Efficiently](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mgmt_compare_screen_flow_versions.htm&release=260&type=5 "Use the Compare Versions feature to automatically track what’s changed between any two versions of a screen flow. View changes to screen flow elements, resources, fields, properties, components, and styles between flow versions.")