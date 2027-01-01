---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3412619d638a3f0021cd6a6e25e0c3acc39b0529f78bfebf1238dcb4ef3dd72a
title: Configure Stage Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_configure_stage_operations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_stage_operations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd3ed258af4bbf2cffd5c5908b6ce15c45daf82956d577bac6bd4ed0d929a21f
description: "Define the specific behaviors and permissions for each visit status: Planned, In Progress, Completed."
products:
  - Life Sciences
release: "264"
---
# Configure Stage Operations

Define the specific behaviors and permissions for each visit status: Planned, In Progress, Completed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d147794e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147794e66 ">To configure stage operation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147794e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Configure planned stage.
    1. Click ![Add stage operation icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_add_stage_operation_icon.png) for Stage Operations.
    2. Enter an operation name.
    3. Select **Create**, **Edit**, and **Delete**.
    4. For Priority, leave the default value unless you have multiple stage operations and must set the priority order.
        
        The default value is 1.
    5. Save your changes.
    6. Click **Stage Operation Actions**.
    7. Click **Add Actions**, and then select **Open Component**.
    8. Select the open component that you created for starting geolocation tracking.
    9. Save your changes.
2. Configure In Progress stage.
    1. Click ![Add stage operation icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_add_stage_operation_icon.png) for Stage Operations.
    2. Enter an operation name.
    3. Select **Create**, **Edit**, and **Delete**.
    4. For Priority, leave the default value unless you have multiple stage operations and must set the priority order.
        
        The default value is 1.
    5. Save your changes.
    6. Click **Stage Operation Actions**.
    7. Click **Add Actions**, and then select **Open Component**.
    8. Select the open component that you created for ending geolocation tracking.
    9. Save your changes.
3. Configure Completed stage.
    1. Click ![Add stage operation icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_add_stage_operation_icon.png) for Stage Operations.
    2. Enter an operation name.
        
        Make sure **Create**, **Edit**, and **Delete** aren't selected.
    3. For Priority, leave the default value.
        
        The default value is 1.
    4. Save your changes.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note No stage operation actions are required unless specific state transitions are needed for the Completed stage.