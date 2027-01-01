---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ced54eae90bed367c76106cd134577072dcf658c42d385e1d4fd0aa3443aacb8
title: Manage Flow Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_manage_flow_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_manage_flow_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6338325d0ce064187cad37e565d0a03d18a2c94ef57ed49a0987f3d562e6b4b9
description: Create tags to label and organize your flows based on your requirements, and find flows without relying on naming conventions. Edit or delete tags as your needs change.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Manage Flow Tags

Create tags to label and organize your flows based on your requirements, and find flows without relying on naming conventions. Edit or delete tags as your needs change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d189164e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189164e68 ">To create, edit, and delete tags</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189164e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Every tag belongs to a tag category. You manage tags on the Tags tab in the Automation app.

## Create a Tag

Create a tag in a tag category so you can add it to flows.

Create at least one tag category. See [Manage Tag Categories](https://help.salesforce.com/s/articleView?id=platform.automate_ala_manage_tag_categories.htm&release=264.0.0&type=5 "Create tag categories to group related tags, such as by department or project, so your admins and builders can find and filter flows more easily. Edit a category to update its name or description, or delete it when you no longer need it.").

A tag category can have up to 15 tags.

1. In the Automation app, click the **Tags** tab, and then click the **Tags** subtab.
2. Click **New Tag**.
3. Enter a name for the tag, such as Sales, and select the tag category.
4. Save your changes.

After you create tags, add them to flows. See [Add Tags to Flows](https://help.salesforce.com/s/articleView?id=platform.automate_ala_add_flow_tags.htm&release=264.0.0&type=5 "Add tags to flows to classify them by business domain, team, or purpose. Add tags from the flows list view, the flow details page, the Tags tab, or when you save a flow. Then filter or search the flows list view by tag to find the flows you need.").

To see a list of all flows that have a specific tag, see [Review Tag Usage](https://help.salesforce.com/s/articleView?id=platform.automate_ala_review_tag_usage.htm&release=264.0.0&type=5).

## Edit a Tag

Rename a tag or move it to a different tag category.

1. In the Automation app, click the **Tags** tab, and then click the **Tags** subtab.
2. From the row action menu of the tag, select **Edit Tag**.
3. Make your changes and save them.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note A tag category can have up to 15 tags. You can't move a tag to a category that already has 15 tags.

## Delete a Tag

Delete tags that you no longer need.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note When you delete a tag, Salesforce removes it from every flow that has it. The flows remain intact. Before you delete a tag, check its usage. See [Review Tag Usage](https://help.salesforce.com/s/articleView?id=platform.automate_ala_review_tag_usage.htm&release=264.0.0&type=5).

1. In the Automation app, click the **Tags** tab, and then click the **Tags** subtab.
2. From the row action menu of the tag, select **Delete Tag**.
3. Confirm the deletion.