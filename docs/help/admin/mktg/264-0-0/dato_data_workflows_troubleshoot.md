---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f68c166350c985664d99c5c363f64566ca8a8fe2053fbd30629ed16487eb544e
title: Troubleshoot a Workflow in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_workflows_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_workflows_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5a606747f665f0f6553f663869225410a20aef4bf6e6e748e6f5a0ef65b9645
description: If a workflow fails, view the log file to see what caused the failure. A workflow can run for 6 hours. If the workflow doesn’t finish executing in that time, it times out.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Troubleshoot a Workflow in Marketing Cloud Intelligence

If a workflow fails, view the log file to see what caused the failure. A workflow can run for 6 hours. If the workflow doesn’t finish executing in that time, it times out.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60052e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60052e41 ">To troubleshoot a workflow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60052e41 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. On the Connect & Mix tab, select **Workflows**.
2. Select the failed workflow, and click **Show Run Status**.
    
    A window shows the run status of each element in the workflow. The information is updated while the workflow runs
    
    ![workflow process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_Workflow_Process.png)
3. To investigate why a workflow failed to run, click **Log**. Each instance has its own ID.
    
    ![workflow log](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_Workflow_Log.png)