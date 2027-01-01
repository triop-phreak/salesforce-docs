---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2c3ba0110e61aab75ebbac470321117ba3f62f35c777ed2f0fe4e2e7aa1368d
title: Choosing Which Choice Resource to Use in Screen Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_using_choice_resources_with_flow_screen_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_using_choice_resources_with_flow_screen_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ca714c733fc0e5703c9b9e4d29d355fa3fa81d112d4ab8dbdd09ed7319f77ef
description: Choice resources display selectable options in flow screens. Choice resources can appear as radio buttons, checkboxes, or picklist fields. There are several options for choice resources that you can use, depending on your business need. We recommend using a choice resource only when you can’t use a record choice set or a picklist choice set.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Choosing Which Choice Resource to Use in Screen Components

Choice resources display selectable options in flow screens. Choice resources can appear as radio buttons, checkboxes, or picklist fields. There are several options for choice resources that you can use, depending on your business need. We recommend using a choice resource only when you can’t use a record choice set or a picklist choice set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Record choice sets and picklist choice sets are easier to configure and don’t require as much maintenance as choices because they're using records and picklists from your org. For example, if a value is added to a picklist in your org, the flow uses the updated picklist values without you needing to update the flow.

 
| If you want the user to select... | Use this resource |
| --- | --- |
| A custom option that only exists in the flow, and can’t be generated from a record, picklist field, or multi-select picklist field | Choice |
| From a collection of existing records | Collection Choice Set |
| From a set of values that correspond to an existing picklist or multi-select picklist field | Picklist Choice Set |
| From a set of filtered records | Record Choice Set |

#### See Also

- [Record Choice Set Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_recordchoice.htm&release=264.0.0&type=5 "Generate a set of choices using a filtered list of records.")
- [Picklist Choice Set Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_picklistchoice.htm&release=264.0.0&type=5 "Generate a set of choices using the values of a picklist or multi-select picklist field.")
- [Choice Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_choice.htm&release=264.0.0&type=5 "Create a choice option for a screen component, such as a Radio Buttons or Multi-Select Picklist component.")