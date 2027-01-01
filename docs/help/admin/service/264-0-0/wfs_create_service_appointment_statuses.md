---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e76f126c7f7789ed22cac1e92c90aa97e3786049d666b44eb0fe46e1c7f1a5ba
title: Create Service Appointment Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_create_service_appointment_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_create_service_appointment_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a67e931109c53cb5b4b47c1d64c8c49be50eec6db5a3ac037a37b113d79ef748
description: Define the statuses a service appointment moves through, and map each status to a status category that reflects its stage.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create Service Appointment Statuses

Define the statuses a service appointment moves through, and map each status to a status category that reflects its stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29635e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29635e64 ">To create service appointment statuses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29635e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

A service appointment status is a picklist value on the Service Appointment object. Each status maps to a status category, such as Scheduled, In-Progress, or Completed, that reflects where an appointment is in its lifecycle.

The statuses you create depend on how your team works: on-site or in the field. Based on which scheduling methods are enabled in your org, we recommend creating the following statuses.

  
| Situation | On-Site | Field |
| --- | --- | --- |
| The appointment is created but not yet assigned. | None | None |
| A service resource is assigned to the appointment. | Scheduled | Scheduled |
| The appointment is sent to the assigned resource. | NA | Dispatched |
| The appointment is underway. | In-progress | In-progress |
| The appointment is canceled. | Canceled | Canceled |
| The appointment is finished. | Completed | Completed |
| The appointment can't be finished. | NA | Not Completed |
| A customer arrives at a branch. | Checked-in | NA |
| The customer doesn't show up. | No Show | NA |

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Click **Service Appointment**.
3. Click **Fields & Relationships**, and then select the **Status** field.
4. In the Status Picklist Values section, select **New**.
5. For **Label**, enter a name for the status, such as Scheduled.
    
    The API name is set automatically to match the label.
6. For **Status Category**, select the category that represents this status.
7. Save the status.
    - To save this status and add another one, select **Save & New**.
    - To save this status and finish, select **Save**.
8. Repeat these steps to create each status listed in the table for your deployment model.
    
    The statuses appear in the Status Picklist Values list, each with its assigned status category.