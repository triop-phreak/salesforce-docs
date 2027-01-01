---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd97b4097b792c072a12a5621acf29e1f29f7db9fe8e06412e7a3791035c0482
title: Organize Flows with Flow Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_flow_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_flow_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d18e5da817d51e3a04aefa476072806ad4ef3d2ec8c1bb557b48f6c2fc2987e
description: Use flow tags to organize flows by business domain, team, or purpose without relying on flow naming conventions. To find flows that share a tag, filter or search the flows list view by tag. Group tags into tag categories to keep a large tag list easy to navigate.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Organize Flows with Flow Tags

Use flow tags to organize flows by business domain, team, or purpose without relying on flow naming conventions. To find flows that share a tag, filter or search the flows list view by tag. Group tags into tag categories to keep a large tag list easy to navigate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Flow tags are labels that you add to flows to organize them. To see which tags a flow has without opening the flow, view the **Tags** column in the flows list view.

![Flows list view with the Tags column showing the tags on each flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automation_app/automate_ala_flow_tags_list_view.png)

## How Tags and Tag Categories Work

Every tag belongs to a tag category, so create the category first. A tag category groups related tags, such as a Business Area tag category that contains Sales, Service, and Finance tags.

Tags apply to the flow itself, not to a specific flow version. When you add a tag to a flow, the tag stays with the flow as you create versions.

These limits apply:

- 8 tags per flow
- 15 tags per tag category
- 10 tag categories per org

## Where You Work with Flow Tags

You work with flow tags in four places:

- **Tags tab:** Create and manage tag categories and tags, add a tag to multiple flows, and review each tag's usage.
- **Flows list view:** View the tags on each flow, add or remove tags for a flow, and filter or search flows by tag.
- **Flow details page:** View the number of tags on a flow in the highlights panel. The count is read-only. To add or remove tags for the flow, select **Manage Tags** from the action dropdown menu.
- **Flow Builder save window:** Create, add, or remove tags when you save a new flow, save a flow as a new flow, or save a flow as a template.

![Tags tab in the Automation app with the Tags and Tag Categories subtabs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automation_app/automate_ala_flow_tags_tab.png)

## Tags on the Flow Details Page

The **Tags** field shows the number of tags on a flow, and the count is read-only. To open the **Tags** tab, click the number.

To add or remove tags for the flow, select **Manage Tags** from the action dropdown menu on the flow details page. See [Add Multiple Tags to a Single Flow](https://help.salesforce.com/s/articleView?id=platform.automate_ala_add_flow_tags.htm&release=264.0.0&type=5).

You need the field only to see the number of tags on a flow at a glance from the flow details page. You can add tags to a flow without the field. By default, the highlights panel doesn't include the field. To show the field, an admin creates a new compact layout for the Flow object in Object Manager and includes the **Tags** field. For the steps, see [Create Compact Layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_create.htm&type=5&language=en_US).

![Flow details page highlights panel with the Tags field showing the number of tags](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automation_app/automate_ala_flow_tags_highlights.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

In a Business Area tag category, create an Incident Management tag. Add the tag to every flow that handles incidents, such as Close the Incident, Reassign Incident Owner, and Set the hold reason. Then filter the flows list view by the Incident Management tag to find every incident-related flow.

![Flows list view filtered by the Incident Management tag](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automation_app/automate_ala_flow_tags_filter.png)

1. **[Manage Tag Categories](https://help.salesforce.com/s/articleView?id=platform.automate_ala_manage_tag_categories.htm&release=264.0.0&type=5)**  
    Create tag categories to group related tags, such as by department or project, so your admins and builders can find and filter flows more easily. Edit a category to update its name or description, or delete it when you no longer need it.
2. **[Manage Flow Tags](https://help.salesforce.com/s/articleView?id=platform.automate_ala_manage_flow_tags.htm&release=264.0.0&type=5)**  
    Create tags to label and organize your flows based on your requirements, and find flows without relying on naming conventions. Edit or delete tags as your needs change.
3. **[Add Tags to Flows](https://help.salesforce.com/s/articleView?id=platform.automate_ala_add_flow_tags.htm&release=264.0.0&type=5)**  
    Add tags to flows to classify them by business domain, team, or purpose. Add tags from the flows list view, the flow details page, the Tags tab, or when you save a flow. Then filter or search the flows list view by tag to find the flows you need.
4. **[Find Flows by Tag and Review Tag Usage](https://help.salesforce.com/s/articleView?id=platform.automate_ala_review_tag_usage.htm&release=264.0.0&type=5)**  
    Find the flows that share a tag, and check where a tag or tag category is used before you edit or delete it. Filter or search the flows list view by tag, or review usage on the Tags tab.