---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b643913a84290446c3b3517fd6f1bdc6e1e29c55a2ffed4ab580da7c82db9981
title: Automatically Generate Estimated Energy Use Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_automatically_generate_estimated_energy_use_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_automatically_generate_estimated_energy_use_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e5b3cac43654f912fafea8120589cc9b975c7287eb98e9c013639112062206d
description: Make sure that your energy use data remains complete and ready for compliance by automatically filling missing information with estimated records.
products:
  - Net Zero
release: "264"
---
# Automatically Generate Estimated Energy Use Records

Make sure that your energy use data remains complete and ready for compliance by automatically filling missing information with estimated records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41566e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41566e72 ">To generate estimated energy use records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41566e72 ">Manage Energy Use Record Automation</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Estimated Energy Use Criterias**.
2. Select the criteria record.
3. From the actions menu, select **Generate Energy Use Record**.
4. Select a duration in which to generate the energy use record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The end date must be less than one year from the start date.
5. If the filling method in the estimated energy use criteria is manual, enter an energy consumption value.
6. Click **Generate**.
    
    Creates an estimated energy use job run record, filters the stationary asset records based on the selected criteria, and creates the energy use records for the filtered stationary assets.

To view the estimated energy use job run records, go to the Related tab. To view the generated energy use records, go to the Related tab on the estimated energy use job record.

The time taken to create the estimated energy use records depends on the number of stationary assets that match the estimation criteria. Your Salesforce admin can track the job’s progress in Monitor Workflow Services. For more information about monitoring your running jobs, see [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&language=en_US).