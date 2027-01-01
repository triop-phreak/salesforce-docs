---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f6696ceeb122a11ab7da20c0012d7c12f8454ba2add97a84ceebcaa70765244
title: Assign Permission Sets for Actionable Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6d8de3eb5298b5ce1b544b6f156d34793c9bff614caccdde00b8bfae01264ca
description: Give users access to use the Actionable Segmentation feature by assigning permission sets.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Assign Permission Sets for Actionable Segmentation

Give users access to use the Actionable Segmentation feature by assigning permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

Add permissions in the Actionable Segmentation permission set:

1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
2. Click **Actionable Segmentation**.
3. Click the **System Permissions** link.
4. Click **Edit**.
5. Select the following permissions:
    
    - **Actionable Segmentation Admin**
    - **Actionable Segmentation List Manager**
    - **Actionable Segmentation Objects**
    - **Actionable Segmentation Engagement**
6. Save your changes.

#### See Also

- [Permissions to Work with Data Processing Engine](https://help.salesforce.com/s/articleView?id=sf.concept_data_processing_engine_permission.htm&language=en_US)

## Assign the Permission Set

Based on these user persona, assign permission sets for your users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:26.666666666666668%">
            <col style="width:33.33333333333333%">
            <col style="width:40%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10456e176">User Persona</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10456e178">User Action</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10456e180">Permission Set</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d10456e176 ">Admin</td>
              <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10456e178 ">Create and activate actionable list definitions</td>
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d10456e180 ">
                <ul>
                  <li>Actionable Segmentation</li>
                  <li>Data Pipelines Base User</li>
                  <li>Query for Data Pipelines</li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d10456e176 ">Sales or service executives</td>
              <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10456e178 ">Create and configure actionable lists</td>
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d10456e180 ">
                <ul>
                  <li>Actionable Segmentation</li>
                  <li>Query for Data Pipelines</li>
                  <li>View Setup and Configuration Permission</li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d10456e176 ">Sales or service agents</td>
              <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10456e178 ">Engage with prospects</td>
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d10456e180 ">Actionable Segmentation</td>
            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click a user’s name.
3. Under Permission Set Assignments, click **Edit Assignments**.
4. Save your changes.