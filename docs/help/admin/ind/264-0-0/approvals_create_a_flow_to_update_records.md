---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c8fb0f4b0647eb7569723a1f2d6de03aa6a58c30da57b27105c4ff1511f82bf
title: User Interface, Component, and List View Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_create_a_flow_to_update_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_create_a_flow_to_update_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32776685d35db46ff4733b1991044df9ee0cb7a363605e67ec937e7813dd4700
description: This section covers known behaviors and limitations for front-end components and list views.
products:
  - Revenue Cloud
release: "264"
---
# User Interface, Component, and List View Behavior

This section covers known behaviors and limitations for front-end components and list views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

## Approval Trace Component

The Approval Trace component is a predefined, locked tool that you can’t customize.

The component shows only the record that’s associated with the approval submission. It doesn’t show details for its related records. For example, if you submit an approval for a quote line item, the Approval Trace component doesn’t show the work items associated with the parent quote. If your business requires extended visibility from a single page, redesign the approval flow.

## Approval List Views

- You can’t modify the filters in the Assigned Approval Work Items list view.
- Custom list views cannot filter approval work items by ownership because the Approval Work Item object lacks an Owner field. To view the work items assigned to you, use the Assigned Approval Work Items list view.
- You can't modify the sharing settings of the default list views in Advanced Approvals.
- You can't delete any default list view in Advanced Approvals.

## Approval Object Page Layout Customization

You can't customize the layout of the Approval object pages before the records are created.

To override the default page layout for objects, you can do the following.

- Viewing a record after creation activates the default page layout.
- From the App Launcher, search for any Approval object. Change the view to a List View, then click on any record. When you click the Details tab, the object's page layout is activated.