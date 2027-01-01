---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87c8fd77c3ca094f04cfeb3b49d4f2c7e5dfcb5132dec63b8307dbd121b7edca
title: Schedule Multiple Resources for On-Site Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_config_scheduling_onsite_multi_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_config_scheduling_onsite_multi_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60fd5e231f3b7d7c20e82a3a4b3aff77316bf6f88f40481ae88f81b9099ec900
description: Let users assign more than one service resource to an on-site service appointment, such as a consultation that requires two officers. Also, set the maximum number of resources per appointment.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Schedule Multiple Resources for On-Site Appointments

Let users assign more than one service resource to an on-site service appointment, such as a consultation that requires two officers. Also, set the maximum number of resources per appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17399e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17399e64 ">To schedule multiple resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17399e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

Turn on on-site scheduling. See [Enable On-Site Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_enable_on_site_scheduling.htm&release=264.0.0&type=5 "Make on-site scheduling available across your org and set the options that shape appointments at your branches.").

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Scheduling and Optimization**.
2. Select the **On-Site Scheduling** tab.
3. Turn on **Schedule Multiple Resources**.
4. In **Maximum resources per appointment**, enter a value from 1 through 20.
    
    The default is 20.

When users schedule an on-site appointment, they can select multiple service resources. Each resource is required or optional, and at least one resource must be required. One resource is the primary resource. Workforce Scheduling uses the primary resource for skill matching and creates the calendar event for the primary resource.

Available time slots are the slots that all selected resources have in common.