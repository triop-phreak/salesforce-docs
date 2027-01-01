---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e039b15614d631f20b081798ca15d0f38eca08dbe3f1dd23383286279256a39
title: Troubleshoot Batch Job Execution Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_debug_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_debug_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52afb722f48041d6be794ef3ee8e43e61c084751c1491ef16bf1c44b4447e50b
description: Einstein Candidate Matching uses a batch job to process large volumes of records within the flow to match candidates with clinical trials. If you encounter issues while executing the batch job, you can debug them.
products:
  - Life Sciences
release: "264"
---
# Troubleshoot Batch Job Execution Errors

Einstein Candidate Matching uses a batch job to process large volumes of records within the flow to match candidates with clinical trials. If you encounter issues while executing the batch job, you can debug them.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization. [Learn more](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64301e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64301e72 ">To manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64301e72 ">Clinical Trial Manager</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Monitor Workflow Services, and select it.
2. Click **Candidate-Trial Matching Batch Job**.
3. Click the name that has a **Completed With Failures** status.
4. In the Research study candidate trial matching batch job setup page, select the Failed Records tab and then click the name to check the failed record.
5. In the Batch Job Part Failed Record page, you can check the issue in the Error field in the Details tab.
6. Fix the issues and rerun the batch job. If the issue persists, contact your Salesforce support.