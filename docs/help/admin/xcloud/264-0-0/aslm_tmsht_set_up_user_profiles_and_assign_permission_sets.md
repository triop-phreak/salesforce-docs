---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccd038ebb9b0ba15cab44146b77c538bfe233052fee03ffc1bf0ca9ce96d03b5
title: Set up Permission Set Groups for Timesheets and Labor Cost Optimization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_set_up_user_profiles_and_assign_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_set_up_user_profiles_and_assign_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbf0f5da61f359c152bac0fd7fb667cf772d5962acac0bd3a728fc3721346458
description: Timesheets and Labor Cost Optimization is built for the Field Service Technician and Supervisor personas. Assign the right permission sets for the admin, supervisor, and technician permission set groups and assign them to users to allow Timesheets and Labor Cost Optimization access.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set up Permission Set Groups for Timesheets and Labor Cost Optimization

Timesheets and Labor Cost Optimization is built for the Field Service Technician and Supervisor personas. Assign the right permission sets for the admin, supervisor, and technician permission set groups and assign them to users to allow Timesheets and Labor Cost Optimization access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24208e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24208e61 ">To create access labor cost permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24208e61 ">Labor Cost Optimization license</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Permission Set Assignments for Profiles">
        <caption>Permission Set Assignments for Profiles</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24208e95">USER PERSONAS</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24208e98">Permission Sets</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERSONAS" class="slds-cell-wrap" style="vertical-align:top;" headers="d24208e95 ">System Administrator</td>

            <td data-label="Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d24208e98 "> Labor Cost Optimization Admin</td>

          </tr>
          <tr class="">
            <td data-label="USER PERSONAS" class="slds-cell-wrap" style="vertical-align:top;" headers="d24208e95 ">Supervisor / Crew Lead</td>

            <td data-label="Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d24208e98 ">Labor Cost Optimization Supervisor</td>

          </tr>
          <tr class="">
            <td data-label="USER PERSONAS" class="slds-cell-wrap" style="vertical-align:top;" headers="d24208e95 ">Field Service Technician</td>

            <td data-label="Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d24208e98 ">
              <p>Labor Cost Optimization Resource</p>
              <p>Field Service Mobile License</p>
              <p>Field Service Resource License</p>
              <p style="margin-bottom:0;">Field Service Resource Permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign the Labor Cost Optimization Admin permission set to yourself as the system administrator.
    1. From Setup, find and select **Users**.
    2. Click your user name.
    3. Click **Permission Set Assignments**.
    4. Click **Edit Assignments**.
    5. Move the permission sets that you need from the Available Permission Sets column to the Enabled Permission Sets column.
        
        For example, move **Labor Cost Optimization Admin** to the Enabled Permission Sets column.
    6. Save your changes.
2. Create the Supervisor permission set group, add permission sets to it, then assign the group to supervisors.
    1. From Setup, find and select **Permission Set Groups**.
    2. To create a new permission set group for supervisors, click **New Permission Set Group**
        
        Alternatively, you can select an existing permission set group for your supervisors.
    3. Enter a name for the permission set group, then save your changes.
        
        For example, enter Supervisor for Field Service.
    4. Click **Permission Sets in a Group**, then **Add Permission Set**.
    5. Click **Labor Cost Optimization Supervisor** permission set, click **Add**, then click **Done**.
    6. Go back to the permission set group page.
    7. Click **Manage Assignments**.
    8. Click **Add Assignments**, then select the usernames of who you want to assign as supervisors.
    9. Click **Assign**, then click **Done**.
3. Create the Technician permission set group, add permission sets to it, then assign the group to technicians.
    1. From Setup, find and select **Permission Set Groups**.
    2. To create a new permission set group for technicians, click **New Permission Set Group**
        
        Alternatively, you can select an existing permission set group for your technicians.
    3. Enter a name for the permission set group, then save your changes.
        
        For example, enter Technician for Field Service.
    4. Click **Permission Sets in a Group**, then **Add Permission Set**.
    5. Click **Labor Cost Optimization Resource** permission set, click **Add**, then click **Done**.
    6. Go back to the permission set group page.
    7. Click **Manage Assignments**.
    8. Click **Add Assignments**, then select the usernames of who you want to assign as supervisors.
    9. Click **Assign**, then click **Done**.
4. Create a service resource record.
    
    Create service resources — individual technicians who can attend customer appointments — so that you can assign appointments to users.
    
    1. From the App Launcher, find and select **Service Resources**.
    2. Click **New**.
    3. Enter a name and select the user that you want to assign as a service resource.
    4. In Resource Type, select **Technician**.
    5. Select **Active**.
    6. Save your changes.