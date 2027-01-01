---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92c3a6d13dec137b60c0e6be2a647c0c09323d0a988cefe89a2875c761e3ebbd
title: Set Up Timesheets and Labor Cost Optimization in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_timesheet.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_timesheet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e705e861931e0344bda9844b5cf12137494ebe46ba0b0863c9962c56bf5d0d84
description: Timesheets and Labor Cost Optimization lets field technicians log their time against work orders and assets, and lets supervisors review and approve timesheets, so manufacturers can track labor costs for service work.
products:
  - Manufacturing
release: "264"
---
# Set Up Timesheets and Labor Cost Optimization in Manufacturing Cloud

Timesheets and Labor Cost Optimization lets field technicians log their time against work orders and assets, and lets supervisors review and approve timesheets, so manufacturers can track labor costs for service work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud and the Labor Cost Optimization license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30828e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30828e69 ">To set up Timesheets and Labor Cost Optimization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30828e69 ">Labor Cost Optimization Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30828e69 ">To review and approve timesheets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30828e69 ">Labor Cost Optimization Supervisor permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30828e69 ">To create timesheets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30828e69 ">Labor Cost Optimization Resource and Field Service Resource Permissions permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A field service team services equipment across several customer sites. Technicians log time, travel, and meals from the mobile app, and crew leads approve the timesheets in bulk at the end of each pay period.

1. Turn on Field Service.
    
    See [Enable Field Service for Timesheets and Labor Cost Optimization](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_enable_field_service.htm&type=5&language=en_US).
2. Create permission set groups for admins, supervisors, and technicians, and assign them.
    
    See [Set up Permission Set Groups for Timesheets and Labor Cost Optimization](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_set_up_user_profiles_and_assign_permission_sets.htm&type=5&language=en_US).
3. Turn on Timesheets and Labor Cost Optimization, and set the sharing settings for its objects.
    
    See [Enable Timesheets and Labor Cost Optimization](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_enable_timesheets_and_labor_cost_optimization.htm&type=5&language=en_US).
    
    See [Sharing Settings for Timesheets and Labor Cost Optimization Objects](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_sharing_settings_for_timesheets_objects.htm&type=5&language=en_US).
4. Create a timesheet template, and set default picklist values.
    
    See [Creating a Timesheet Template](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_creating_a_timesheet_template.htm&type=5&language=en_US).
    
    See [Set Default Picklist Values for Timesheets and Labor Cost Optimization Objects](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_set_default_picklist_values_for_timesheet_objects.htm&type=5&language=en_US).
5. Set up the flows that automate time entries, meal calculation, and validation.
    
    See [Set up Flows for Timesheets and Labor Cost Optimization](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_set_up_flows_for_timesheets.htm&type=5&language=en_US).
6. Add the Timesheets component to the Salesforce Field Service mobile app.
    
    See [Add the Timesheets Component to Field Service Mobile](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_add_the_timesheets_component_to_field_service_mobile.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Timesheets and Labor Cost Optimization](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheet_automation_and_labor_cost_association.htm&type=5&language=en_US)
- [About Timesheets and Labor Cost Optimization](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_learn_about_timesheets.htm&type=5&language=en_US)