---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88423fd36a34f231855808b5a24a79f28d4a791923aa711ee0a2adfcbce67b03
title: Group Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b541c3b7c5f89d223c8fd50214f71b039c9240501841946a7e76b1728972339
description: Organize related elements into a named, collapsible section of your flow. Groups are available only in auto-layout mode.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Group Element

Organize related elements into a named, collapsible section of your flow. Groups are available only in auto-layout mode.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Flow Builder remembers your expand and collapse preferences for this element on the canvas. Your view is stored locally in your browser and persists between sessions on the same browser; this setting is specific to you and does not affect the view of other users. However, if you clear your browser's cookies and other site data, or switch to a different browser, your preferences reset to the default expanded view. Clearing cached images or files doesn't affect this setting.

 
| Field | Description |
| --- | --- |
| **Label** | Identifies the name for this group on the canvas. |
| **API Name** | The requirement for uniqueness applies only to elements within the current flow. Two elements can have the same API name, provided they're used in different flows. An API name can include underscores and alphanumeric characters without spaces. An API name begins with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| **Description** | An optional description of the group's purpose. |

## Usage

A group is a named container that holds related elements in a flow, such as the steps that validate input or that create records. Groups don't affect how your flow works, only how it's visually organized.

#### See Also

- [Group Flow Elements in Auto-Layout](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_group_elements.htm&release=264.0.0&type=5 "Organize related flow elements into named, collapsible sections to make complex flows easier to navigate and maintain.")
- [Add an Element to a Group](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_group_elements_add.htm&release=264.0.0&type=5 "Add a new element directly inside a group as you build your flow.")
- [Move an Element to a Group](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_group_elements_move.htm&release=264.0.0&type=5 "Move an existing element into a group, even if it's already in a different group.")
- [Delete an Element from a Group](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_group_elements_delete_element.htm&release=264.0.0&type=5 "Delete an element that a group no longer needs, without deleting the rest of your flow.")