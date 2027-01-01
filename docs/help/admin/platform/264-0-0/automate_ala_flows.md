---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c0ee5f216d731f3900eb93be389147d8e737015df73a592d969baa42784a515
title: Flows Tab of the Automation App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 000a337de261bfb9143d3fb3b016c488f3ae0ce1d83e78388264f249c248dd62
description: View standard and custom list views of all your flows. Search for flows by keywords in flow labels and descriptions, or by tag, and filter or sort them by fields such as type, status, tags, last modified date, last modifying user, and associated record fields. Create flows in Flow Builder directly from the Flows tab.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flows Tab of the Automation App

View standard and custom list views of all your flows. Search for flows by keywords in flow labels and descriptions, or by tag, and filter or sort them by fields such as type, status, tags, last modified date, last modifying user, and associated record fields. Create flows in Flow Builder directly from the Flows tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

The Flows tab shows a list view of all flows, recently viewed flows, segment- and form-triggered flows configured with errors, or recently modified flows. Organize and monitor your flows, or see the details of an existing flow. To open the Details page for a flow, click the flow label or the active version label. There, you can edit details such as Category and Subcategory.

## Search, Filter, and Sort Flows

Use the search box to find flows by keywords in flow labels and descriptions, or by tag. Use the filter controls to narrow the list by fields such as type, status, and Tags. To reorder the list, sort flows by fields such as last modified date. To find flows that share a tag, see [Find Flows by Tag and Review Tag Usage](https://help.salesforce.com/s/articleView?id=platform.automate_ala_review_tag_usage.htm&release=264.0.0&type=5 "Find the flows that share a tag, and check where a tag or tag category is used before you edit or delete it. Filter or search the flows list view by tag, or review usage on the Tags tab.").

## Column Descriptions

The standard list views include these columns. If you create a custom list view in the Flows tab, you can specify which columns appear.

 
| Column | Description |
| --- | --- |
| Flow Label | User-friendly label given to the latest version of the flow by the flow creator or editor. |
| Status | Status of the flow version. See [Flow Statuses](https://help.salesforce.com/s/articleView?id=platform.automate_ala_flows.htm&release=264.0.0&type=5). |
| [Flow Type](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5 "A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow.") | Type of the flow, for example, screen flow. |
| Element Error Rate | The flow's health status, expressed as a percentage of total flow element activations that resulted in errors during the last flow occurrence. |
| Tags | Tags on the flow. To learn more, see [Organize Flows with Flow Tags](https://help.salesforce.com/s/articleView?id=platform.automate_ala_flow_tags.htm&release=264.0.0&type=5 "Use flow tags to organize flows by business domain, team, or purpose without relying on flow naming conventions. To find flows that share a tag, filter or search the flows list view by tag. Group tags into tag categories to keep a large tag list easy to navigate."). |
| Last Modified Date | Date and time that the flow was last updated. If you update your org, the Last Modified date is the date of the update until you make subsequent changes to the flow. |
| Active Version | User-friendly label given to the active version of the flow by the flow creator or editor. The active version can be different from the latest version. |
| Description | The flow's description, as entered by the flow creator or editor. |
| Action menu | Dropdown menu of actions for the flow. See [Action Menu Options](https://help.salesforce.com/s/articleView?id=platform.automate_ala_flows.htm&release=264.0.0&type=5). |

## Flow Statuses

The Status column shows the status of the flow version. Segment-triggered and form-triggered flow versions can have any status except Paused. Other flow versions can have only the Activated, Draft, and Paused statuses.

Activated

The flow version is active and doesn't have a scheduled trigger. Corresponds to the Active flow status.

Canceled

The flow version is deactivated and all flow interviews are forcibly stopped.

Completed

The flow version is deactivated and all flow interviews reached completion.

Draft

The flow version hasn't been activated yet. Corresponds to the Inactive flow status.

Error

A configuration issue prevents the flow version from running.

Finishing

The flow version is deactivated and some flow interviews haven't yet run.

Paused

The flow version is paused. Corresponds to the Paused flow status.

Preparing

Salesforce is performing backend operations to set up the flow. This status is typically completed in a few moments.

Scheduled

The flow version is active and has a scheduled trigger.

## Action Menu Options

Use the action menu for a flow to:

- Open the active version of a flow
- Open the latest version of a flow
- Add and remove tags with **Manage Tags**
- Change the flow owner
- Delete a flow