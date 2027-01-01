---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80e8603161270adcf1d302542fe9e5f6dbffcf4c2e543cabf8113909ca498197
title: Filter Workflows by Tags in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_tags_filter_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tags_filter_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2a1f01c5dcd7c81c9ecea4cca34b1c67de181165df65e27943053ba43c77749
description: Filter the workflows list view on the Home page by tag to find workflows with specific classifications in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Filter Workflows by Tags in Regrello

Filter the workflows list view on the Home page by tag to find workflows with specific classifications in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d3466e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d3466e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3466e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3466e73 ">To manage workflow list views in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3466e73 ">Admin role, Creator role, or a user with Edit access for the blueprint or
              workflow</td>

          </tr>
        </tbody>
      </table>

Before you can filter by tags, create tags and add them to the blueprint. The tags on a blueprint apply to all workflows that run from it. To learn about creating and adding tags, see [Organize Workflows with Tags and Tag Categories in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tags_and_categories.htm&release=264.0.0&type=5 "Use tags to classify blueprints and workflows in Regrello. Use tag categories to organize your tags in the list of tags. You can filter workflows by tags in the Home page workflow list view.")

1. In the navigation sidebar, click **Home**.
    
    The list of workflows appears.
2. Click **Columns**, then search for and select **Tags**.
    
    This step adds the Tags column to the list view so you can filter on it.
3. Click **Apply**.
    
    The window closes and the workflows list view appears on the Home page with the Tags column visible.
4. Click **Filters**, then click **Add filter**.
5. In the first dropdown, select **Tags**.
6. In the second dropdown, select **Contains any of**.
7. In the third dropdown, select the tags you want to filter by.
8. Click **Apply**.
    
    Regrello filters the workflows list to show only workflows that have the selected tags.
9. Optionally, save the filtered list view for future use:
    1. Click **Save as**.
    2. Enter a name for the list view.
    3. Click **Save**.