---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52dd9beebd210ca09a6f467232753763010772dfbccff2854334f9cf9818abaf
title: Configure a Dynamic Tree View Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_dynamic_tree_view_create_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_dynamic_tree_view_create_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca18e5c1b1c5b7bb720e1391598c32d2decb4d60ee1d3e5ef505f00c5b347a40
description: Create a dynamic tree view component configuration to show Life Sciences Cloud for Customer Engagement data for related objects in a hierarchical view.
products:
  - Life Sciences
release: "264"
---
# Configure a Dynamic Tree View Component

Create a dynamic tree view component configuration to show Life Sciences Cloud for Customer Engagement data for related objects in a hierarchical view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d248778e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248778e66 ">To create a dynamic tree view component configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248778e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Component Library**.
3. Select **Dynamic Tree View Component Configurations**, and then click **New**.
4. Enter the basic details for the component, such as its name and whether it’s active.
5. To filter the records shown for all objects in the component, enter a custom filter logic.
    
    For example, enter Name = 'AccountName' to show the records related to a specific account.
6. In the Child Object Configuration, Parent Object Configuration, and Grandchild Object Configuration fields, enter the API names of the dynamic tree view object configurations that you created for each object you want to show in the component.
7. Choose whether to show a search bar and to let users filter records in the component.
8. Select whether the relationship between the parent and child objects uses a junction object. If it does, enter the details.
    - The API name of the junction object.
    - The API name of the lookup field on the junction object that references the grandparent object.
    - The API name of the lookup field on the junction object that references the related object.
9. Save your changes.

After you save your dynamic tree view component configuration, copy its API name. You need this information to add your component to the parent object’s record page in Lightning App Builder.