---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58180f94a26b7b88ec6db5acd103deaf55ef7f80ded1cef9309eee7827d9c5b2
title: Delete Definition Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_delete_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_delete_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e93dfb8a41b9ca397fae1fc58456e3c2a325a6c0b4f46a486da9a257249d2406
description: Delete Data Processing Engine definition runs that are complete, failed, or have been canceled. When you delete a run, its tasks are also deleted.
products:
  - Cross Cloud
release: "264"
---
# Delete Definition Runs

Delete Data Processing Engine definition runs that are complete, failed, or have been canceled. When you delete a run, its tasks are also deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9142e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9142e60 ">To delete a run:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9142e60 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&amp;release=264.0.0&amp;type=5" title="Assign users system permissions, object access, and permission sets that they require to manage, run, and monitor Data Processing Engine (DPE) definitions. User permissions for Data Processing Engine vary based on the runtime platform your company uses to run definitions.">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Monitor Workflow Services, and then select **Monitor Workflow Services**.
2. Click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/data_processing_engine_dropdown.png) next to the run that you want to delete.
    
    Ensure that the batch job runs that you want to delete are of the type Calc.
3. Click **Delete** | **Delete**.

The run and its associated tasks are deleted.