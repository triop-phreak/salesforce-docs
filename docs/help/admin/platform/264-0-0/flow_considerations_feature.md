---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8ed28eddc9a49c1f359e3e07ea0ab28f0902f5792098e615eefb79a4b764c91
title: Flow Feature Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ba56656736eb61c4d12680bacd892850f211e7cd39526fb0133ab95d9bfbbf1
description: When designing flows, keep these flow feature considerations in mind. Also, some resources, elements, and screen components have more considerations that are described in their reference topics.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Feature Considerations

When designing flows, keep these flow feature considerations in mind. Also, some resources, elements, and screen components have more considerations that are described in their reference topics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

- **[Flow Conditional Visibility Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_conditional_visibility.htm&release=264.0.0&type=5)**  
    Before you set visibility for a screen component, understand the behavior of conditional visibility in flows.
- **[Considerations for Flow Choice Component Default Values](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_default_values.htm&release=264.0.0&type=5)**  
    Important behaviors and limitations to understand when setting default values for choice components in screen flows.
- **[Flow Variable Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_feature_variable.htm&release=264.0.0&type=5)**  
    Before you create a variable resource, understand the behavior of variables in flows.
- **[Multi-Select Resource and Screen Field Considerations for Flows](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_multiselect.htm&release=264.0.0&type=5)**  
    Checkbox Group, Multi-Select Picklist, and Choice Lookup screen components let flow users select multiple choices. Before you start using these screen components, understand how they work in flows—both when you design the flow and when your users run it.
- **[Paused Flow Interview Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_pause.htm&release=264.0.0&type=5)**  
    Before you design flows that contain one or more Wait elements, understand the behavior and guidelines.
- **[Two-Column Flow Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_layout.htm&release=264.0.0&type=5)**  
    If your org has Lightning runtime enabled, you can control whether a flow displays in one column or two columns. Before you use this feature, understand how the flow layout currently behaves.
- **[Considerations for Screen Component Styling](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_applying_style_properties_to_screen_components.htm&release=264.0.0&type=5)**  
    Before you change the width and vertical alignment of screen components, be mindful that the style settings aren't responsive to screen size. Also understand how to lay out components of different heights and when to use sections and blank Display Text components.
- **[Schedule-Triggered Flow Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_trigger_schedule.htm&release=264.0.0&type=5)**  
    A schedule-triggered flow starts at a specified time, runs on a specified frequency, and processes a batch of records. Review these considerations, limits, and special behaviors before creating or activating a schedule-triggered flow.
- **[Record-Triggered Flow Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_trigger_record.htm&release=264.0.0&type=5)**  
    A record-triggered autolaunched flow makes additional updates to the triggering record before or after it’s saved to the database. Understand the considerations and special behaviors of flows that make before- and after-save updates.

#### See Also

- [Flow Resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources.htm&release=264.0.0&type=5 "Each resource represents a value that you can reference throughout the flow.")
- [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.")
- [Standard Flow Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp.htm&release=264.0.0&type=5 "Salesforce provides several standard screen components that extend the types of input fields available in screens.")