---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f45286279ddb819165b771487e0b160a072b6dece6abd210155371c1cd9353b7
title: Add Tags to Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_add_flow_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_add_flow_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75e4cc9b0df0f417bdc45ae4f84074644d755e2a81b2b405ab3200483079a24c
description: Add tags to flows to classify them by business domain, team, or purpose. Add tags from the flows list view, the flow details page, the Tags tab, or when you save a flow. Then filter or search the flows list view by tag to find the flows you need.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add Tags to Flows

Add tags to flows to classify them by business domain, team, or purpose. Add tags from the flows list view, the flow details page, the Tags tab, or when you save a flow. Then filter or search the flows list view by tag to find the flows you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Create a tag category and at least one tag in that category, or create them when you save a flow. See [Manage Tag Categories](https://help.salesforce.com/s/articleView?id=platform.automate_ala_manage_tag_categories.htm&release=264.0.0&type=5 "Create tag categories to group related tags, such as by department or project, so your admins and builders can find and filter flows more easily. Edit a category to update its name or description, or delete it when you no longer need it.") and [Manage Flow Tags](https://help.salesforce.com/s/articleView?id=platform.automate_ala_manage_flow_tags.htm&release=264.0.0&type=5 "Create tags to label and organize your flows based on your requirements, and find flows without relying on naming conventions. Edit or delete tags as your needs change.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d254124e85">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254124e85 ">To add tags to flows</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254124e85 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Tags apply to the flow, not to a specific flow version. A flow can have up to 8 tags. You can add tags in three ways:

- Add several tags to one flow from the flows list view or the flow details page.
- Add one tag to several flows from the Tags tab.
- Create, add, or remove tags in the save window when you save a flow, save it as a new flow, or save it as a template. See [Add or Remove Tags When You Save a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_ala_add_flow_tags.htm&release=264.0.0&type=5).

## Add Multiple Tags to a Single Flow

1. In the Automation app, click the **Flows** tab. Then open the Manage Tags window in one of these ways:
    - From the flows list view, use the row-level action **Manage Tags** for the flow.
    - From the flow details page for a flow, select **Manage Tags** from the action dropdown menu.
2. In the Manage Tags window, search for and select the tags to add.
    
    Each tag you select appears as a pill under the search box. Salesforce adds the tags to the flow when you save your changes. To remove a tag from the flow, click **X** next to the tag name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note A flow can have up to 8 tags.
3. Save your changes.

The **Tags** column in the flows list view shows the tags on the flow. To see only the flows that have a certain tag, see [Filter Flows by Tag](https://help.salesforce.com/s/articleView?id=platform.automate_ala_review_tag_usage.htm&release=264.0.0&type=5) or [Search for Flows by Tag](https://help.salesforce.com/s/articleView?id=platform.automate_ala_review_tag_usage.htm&release=264.0.0&type=5).

To see the tags on a flow at a glance in the highlights panel of the flow record page, add the **Tags** field to the Flow compact layout. The **Tags** field shows the number of tags on the flow, and the count is read-only. To open the **Tags** tab, click the number of tags. See [Tags on the Flow Details Page](https://help.salesforce.com/s/articleView?id=platform.automate_ala_flow_tags.htm&release=264.0.0&type=5).

## Add a Tag to Multiple Flows

1. In the Automation app, click the **Tags** tab, and then click the **Tags** subtab.
2. From the row action menu of the tag, select **Manage Flow Assignments**.
3. In the Manage Tag Name Flows window, search for and select the flows to add the tag to.
    
    Each flow you select appears as a pill under the search box. Salesforce adds the tag to the flows when you save your changes. To remove the tag from a flow, click **X** next to the flow name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note A flow can have up to 8 tags.
4. Save your changes.

## Add or Remove Tags When You Save a Flow

Create, add, or remove tags when you save a new flow, save a flow as a new flow, or save a flow as a template.

1. In Flow Builder, open the save window.
    - For a new flow, click **Save**. The **Save the flow** window opens.
    - For an existing flow, click the arrow next to **Save As New Version**, and then select **Save As New Flow** or **Save as Template**.
2. If the window doesn't prefill the fields, enter a **Flow Label** and **Flow API Name**.
3. In the **Tags** field, search for and select the tags to apply.
    
    Each tag you select appears as a pill under the search box. To remove a tag, click the **X** on its pill.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note A flow can have up to 8 tags.
4. **Optional:** Optional: To use a tag that doesn't exist yet, create the tag. If the tag needs a new category, create the category first.
5. Click **Save**.

Salesforce applies the tags to the flow.