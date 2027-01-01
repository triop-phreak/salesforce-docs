---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6bfa4723c9aab9189012ffbe545c3e62a3044260c130dbd0b903fc9310a2aab
title: Configure Status Values for Resource Absence Handling in Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_resource_absence_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_resource_absence_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec3a51b984eb46b1e071e71e9e99c21a4b7ca20b8491bba8eaa32abb90392dc2
description: To configure the updated status of visits affected by field resource absences, you must update a few Field Service Settings in the Field Service Admin app. Then, you define the status transition flows in Field Service.
products:
  - Health
release: "264"
---
# Configure Status Values for Resource Absence Handling in Home Health

To configure the updated status of visits affected by field resource absences, you must update a few Field Service Settings in the Field Service Admin app. Then, you define the status transition flows in Field Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132066e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132066e63 ">To update Field Service settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132066e63 ">Field Service Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open the Field Service Admin app, and then select **Field Service Settings**.
2. Click **Scheduling** and then make sure **General Logic** is selected.
3. Clear the **Activate approval confirmation on resource absences** option and save your change.
4. Click **Service Appointment Life Cycle**, and then click **Status Transitions**.
5. Accept the default transitions or define the transitions for status values that you want.
    
    For example, let’s say you want the updated status to be Unassigned. Define what values change to Unassigned, and what values Unassigned changes to.
6. Save your changes.

Next, let's clone, configure, and activate the Update Visits for Resource Absence flow.