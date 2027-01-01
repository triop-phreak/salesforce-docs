---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d75e5eb9c9d4f5c047270bfaea3a494c5ed138c3500d9e77e9d1e6901c11febd
title: Multi-Select Resource and Screen Field Considerations for Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_design_multiselect.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_multiselect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef5d15fb8df04cdd81a84d9c52a9327c0c3b6c403ab87ed69b7e207f8590dbba
description: Checkbox Group, Multi-Select Picklist, and Choice Lookup screen components let flow users select multiple choices. Before you start using these screen components, understand how they work in flows—both when you design the flow and when your users run it.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Multi-Select Resource and Screen Field Considerations for Flows

Checkbox Group, Multi-Select Picklist, and Choice Lookup screen components let flow users select multiple choices. Before you start using these screen components, understand how they work in flows—both when you design the flow and when your users run it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Configuring a Checkbox Group, Multi-Select Picklist, or Choice Lookup Screen Component

- These screen components support only one default value. You can’t individually select multiple default values. However, you can manually add a value in the default value field and separate each value with a semicolon.
- You can configure a record choice set resource to assign field values from a user-selected record to variables in the flow. When a Checkbox Group, Multi-Select Picklist, or Choice Lookup screen component uses a record choice set, only values from the last record that the user selects are stored in the flow variables. If multiple Checkbox Group, Multi-Select Picklist, or Choice Lookup components on one screen use the same record choice set, the variable assignments come from the last record selected from all of those components.

## Using Values from a Checkbox Group, Multi-Select Picklist, or Choice Lookup Screen Component

- At run time, the value of a Checkbox Group, Multi-Select Picklist, or Choice Lookup screen component is a concatenation of the user-selected choice values, separated by semicolons. If a selected choice’s value includes semicolons, the semicolons are removed.
- If you reference a Checkbox Group, Multi-Select Picklist, or Choice Lookup screen component in a flow condition:
    - Make sure that each choice in the screen component has a choice value configured.
    - Don’t use the same choice in multiple Checkbox Group, Multi-Select Picklist, or Choice Lookup screen components on the same screen.
- If a Checkbox Group, Multi-Select Picklist, or Choice Lookup has at least one default value, at run time the choices are preselected if the choice’s value matches the default value.

#### See Also

- [Choosing Which Choice Resource to Use in Screen Components](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_using_choice_resources_with_flow_screen_components.htm&release=264.0.0&type=5 "Choice resources display selectable options in flow screens. Choice resources can appear as radio buttons, checkboxes, or picklist fields. There are several options for choice resources that you can use, depending on your business need. We recommend using a choice resource only when you can’t use a record choice set or a picklist choice set.")