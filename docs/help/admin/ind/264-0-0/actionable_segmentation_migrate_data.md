---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 274e4eca943082f65358d4b5b59e233c39b68405524e2fe1dd808a16c355c1a3
title: Move Actionable Segmentation Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_migrate_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_migrate_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12fdae550945ed0d783d76f25a5af10f8940ef3be96b1b1e74fb5a86627cd53d
description: Review these points before you move Actionable Segmentation data, its related records, and setup from sandbox to production and vice versa.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Move Actionable Segmentation Data

Review these points before you move Actionable Segmentation data, its related records, and setup from sandbox to production and vice versa.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1291e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1291e60 ">To move data from sandbox to production and vice versa:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1291e60 ">
              <p>Actionable
                Segmentation</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

Before moving Actionable Segmentation and related data, follow these steps.

1. Deactivate all actionable list definitions.
2. From Setup, in the Quick Find box, enter Outbound Change, and then select **Outbound Change Sets**.
3. To create a change set, click **New**.
4. To add change set components, in the Change Set Components section, click **Add**.
5. Select **Actionable List Definition** as component type.
6. Select the actionable list definitions that you want to move, and click **Add To Change Set**.
7. To add dependencies associated with the selected list definitions, in the Change Set Components section, click **View/Add Dependencies**.
8. Select the Batch Calculation Job Definitions associated with the list definitions, and click **Add To Change Set**.
9. Upload the change set.

After migrating data from sandbox to production or vice versa, run the data processing engine definitions associated with the actionable list definitions, and then activate the actionable list definitions.