---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de3629ae2f3cc59ffdb982466d0387e8905f383bef90e6f02e58d2306e5afc97
title: Delete a Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dataset_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dataset_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f57351424f7b423073e0fe2d2c94c8ee84a05b9bd11a40ed253092c0c03e64a
description: Delete unnecessary datasets to reduce app clutter and avoid reaching your org's total row limit for all registered datasets. You can delete datasets from shared apps on which you have at least Editor access, your My Private App, and, with a special user permission, another user’s My Private App.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Delete a Dataset

Delete unnecessary datasets to reduce app clutter and avoid reaching your org's total row limit for all registered datasets. You can delete datasets from shared apps on which you have at least Editor access, your My Private App, and, with a special user permission, another user’s My Private App.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149866e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149866e70 ">To delete a dataset:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149866e70 ">Use CRM Analytics AND Editor access to the dataset’s app</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149866e70 ">To delete a dataset in another user’s My Private App:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149866e70 ">Manage CRM Analytics Private Assets</td>

          </tr>
        </tbody>
      </table>

Before you delete a dataset, consider the following guidelines.

- You can’t recover a deleted dataset.
- Use the data manager to delete datasets from another user’s My Private App. You can’t see or delete other users’ private datasets from the CRM Analytics home or app tabs. For security reasons, you also can’t view the data in other users’ private datasets.
- You also can’t delete a dataset that’s used in a dashboard, lens, or dataflow. Before you delete a dataset, first remove references to it from dashboards or dataflow transformations, and delete associated lenses.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)
    
    Tip To see where a dataset is used, review the usage information on the dataset’s edit page.
    
    ![The usage section on the dataset edit page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataset_edit_usage.png)
- Analytics doesn’t check or show if a dataset is used in recipes. Be sure to remove dataset references from recipes as well. If you delete a dataset that's used in a recipe, the recipe fails the next time it runs.

1. To locate the Delete Dataset button on the CRM Analytics home or an app page, follow these steps.
    1. Under the Datasets section, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_actions_button.png) next to the dataset that you want to delete.
    2. Click **Edit**.
2. To locate the Delete Dataset button in the data manager, follow these steps.
    1. In the data manager, click the **Data** tab.
    2. On the Datasets subtab, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_actions_button.png) next to the dataset that you want to delete.
    3. Click **Edit Dataset**.
3. On the dataset edit page, click the Delete Dataset button (![Dataset delete button on dataset edit page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataset_delete_button.png)).
    
    If the dataset is in use, CRM Analytics stops the deletion and shows a list of assets that reference the dataset. Click **Got It** and resolve these references before trying again.
4. Click **Delete Permanently**.