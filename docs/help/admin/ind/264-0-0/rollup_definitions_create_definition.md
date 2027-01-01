---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62b496ca71c787772986c6a873bb5aa2750aea7afb53458d540ed251e2699fbe
title: Create a Record Rollup Definition and Sync the Definition Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_create_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_create_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74df16f172f510e664745f71e131fb6ac997684ba44db2c146c7eff0f4735299
description: Create a record rollup definition by specifying rollup objects, filter conditions, and join conditions. Activate the definition, and sync the definition details to generate a Data Processing Engine definition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Record Rollup Definition and Sync the Definition Details

Create a record rollup definition by specifying rollup objects, filter conditions, and join conditions. Activate the definition, and sync the definition details to generate a Data Processing Engine definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2460e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2460e64 ">To create and activate record rollup definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2460e64 ">
              <p>Record Aggregation Access</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2460e64 ">To sync record rollup definitions</td>


            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2460e64 ">
              <p>Record Aggregation Access permission</p>
              <p>AND</p>
              <p>Modify All Data permission</p>
              <p>AND</p>
              <p>Customize Application permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User permission set</p>
            </td>


          </tr>
        </tbody>
      </table>

## Create and Activate a Record Rollup Definition

Create a record rollup definition by specifying rollup objects, filter conditions, and join conditions, and activate the definition.

1. From Setup, in the Quick Find box, enter Rollup Definitions, and then select **Record Rollup Definitions**.
2. To create a record rollup definition, click **New Rollup Definition**.
3. Enter name, description, rollup source object, and rollup target object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/images/icon_note.png)
    
    Note You can’t select Account as the rollup source object.
4. Click **Next**.
5. Specify the join fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/images/icon_note.png)
    
    Note Select a join field from the specified object. This field is used as the join key to merge records with the next object or the previous object as applicable. The join fields dropdown only displays fields of type Text, Lookup, and Master/Detail.
6. Specify the filter conditions to filter records from the specified object.
7. To add intermediate objects, join conditions, and filter conditions, click ![add an object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/rollup_definitions/images/add_object.png).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/images/icon_note.png)
    
    Note If the rollup source and target objects aren’t directly linked to each other, you must add objects that facilitate the traversal path from the rollup source object to the rollup target object.
8. Save the changes and activate the definition.

## Sync Record Rollup Definition Details

After you activate or deactivate a record rollup definition, sync the definition details with the associated Data Processing Engine definition.

1. From Setup, in the Quick Find box, enter Rollup Definitions, and then select **Record Rollup Definitions**.
2. Click **Sync Rollup Definitions**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/images/icon_note.png)
    
    Note When you sync the details for the first time, a new Data Processing Engine definition is created. All subsequent sync operations update the same Data Processing Engine definition.