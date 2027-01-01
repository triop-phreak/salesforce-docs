---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ba0dc388fc62862085f6196616f09d8d8c2e91c618b3e647bf893ebb4e1d469
title: Manage Tag Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_manage_tag_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_manage_tag_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a709ba80a85795198852f49c7f3aaddc85cb6334c8a12032010394d6c0fd7e3
description: Create tag categories to group related tags, such as by department or project, so your admins and builders can find and filter flows more easily. Edit a category to update its name or description, or delete it when you no longer need it.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Manage Tag Categories

Create tag categories to group related tags, such as by department or project, so your admins and builders can find and filter flows more easily. Edit a category to update its name or description, or delete it when you no longer need it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d172349e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172349e68 ">To create, edit, and delete tag categories</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172349e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Every tag belongs to a tag category, so create the category first. You manage tag categories on the Tags tab in the Automation app.

## Create a Tag Category

Your org can have up to 10 tag categories. To add another, delete a category you no longer use.

1. In the Automation app, click the **Tags** tab, and then click the **Tag Categories** subtab.
2. Click **New Category**.
3. In the New Tag Category window, enter a name and a description for the tag category, such as Department or Project.
    
    The API name for the tag category autopopulates.
4. Save your changes.

Create tags in the category so you can apply them to flows. See [Manage Flow Tags](https://help.salesforce.com/s/articleView?id=platform.automate_ala_manage_flow_tags.htm&release=264.0.0&type=5 "Create tags to label and organize your flows based on your requirements, and find flows without relying on naming conventions. Edit or delete tags as your needs change.").

To review the tags in a category, go to [Review Tag Usage](https://help.salesforce.com/s/articleView?id=platform.automate_ala_review_tag_usage.htm&release=264.0.0&type=5).

## Edit a Tag Category

1. In the Automation app, click the **Tags** tab, and then click the **Tag Categories** subtab.
2. From the row action menu of the tag category, select **Edit Tag Category**.
3. Update the name or description, and then save your changes.
    
    The API name is read-only.

## Delete a Tag Category

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_warning.png)

Warning When you delete a tag category, you delete all of its tags and remove them from the flows they were on. The flows themselves remain intact. Before you delete a category, review its tags on the category's **Usage** tab. See [Review Tag Usage](https://help.salesforce.com/s/articleView?id=platform.automate_ala_review_tag_usage.htm&release=264.0.0&type=5).

1. In the Automation app, click the **Tags** tab, and then click the **Tag Categories** subtab.
2. From the row action menu of the tag category, select **Delete Tag Category**.
3. Confirm the deletion.