---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e570b1481a6f4825cbbf06f50b04e48030c31d3da31f4b89c3cbf5cc2477e01e
title: Review Post-Visit Home Healthcare Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_agentforce_postvisit_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_agentforce_postvisit_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e41fdbd3ccd10648958ac804f37012ec163c2692c20f43595650ff8d10db59fd
description: As a care resource, build a complete post-visit summary by combining your fresh assessment notes with the patient's existing profile. Anchor your main narrative in the actual work steps and tasks that you performed during the visit and add extra details like real-time clinical observations and patient responses directly into your agent conversation. Include the patient's full medical history and follow-up tasks to give clear clinical context. Prepare this summary as the starting point for the next visit so future care resources have the immediate context they need to continue care.
products:
  - Health
release: "264"
---
# Review Post-Visit Home Healthcare Summary

As a care resource, build a complete post-visit summary by combining your fresh assessment notes with the patient's existing profile. Anchor your main narrative in the actual work steps and tasks that you performed during the visit and add extra details like real-time clinical observations and patient responses directly into your agent conversation. Include the patient's full medical history and follow-up tasks to give clear clinical context. Prepare this summary as the starting point for the next visit so future care resources have the immediate context they need to continue care.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132620e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132620e66 ">To review post-visit summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132620e66 ">
              <p>Context Service Runtime </p>
              <p>AND</p>
              <p>Health Cloud Foundation</p>
              <p>AND</p>
              <p>Prompt Template User</p>
              <p>AND</p>
              <p>Einstein Field Service User </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Custom permission set created by your Salesforce admin to access the agent for
                visit summary</p>
            </td>

          </tr>
        </tbody>
      </table>

The post-visit home healthcare summary includes post-visit details, previous visit conclusions, and comprehensive 360° patient data such as care activities, observations, vitals, medications, patient condition, and more. The summary also covers follow-up actions captured as work steps and tasks in the work order and the patient's clinical history.

You must have the Field Service mobile app installed on your device.

1. Open the Field Service mobile app.
2. Go to the Schedule tab.
3. Do one of the following:
    - Select a home healthcare visit.
    - Select a date from the calendar and then select a home healthcare visit.
4. Click **Actions**, open the Agentforce panel, and select the agent for Home Health mobile if it isn't selected by default.
5. Enter an utterance for generating the post-visit summary.
    
    For example, enter Generate post-visit summary of patient Charles Green. Specify any other instructions to consider for generating the summary. For example, focus on the patient's medication details.
    
    If the Agentforce panel shows quick actions for visit summaries, you can directly select the action.
    
    Agentforce analyzes your request and summarizes the post-visit summary.
6. Review the summary and do one of the following:
    - Select **Confirm** if you are good with the summary.
    - Select **Regenerate**. The agent regenerates the summary with the latest data.
7. Select **Confirm**.
    
    The agent saves the summary to the Post Work Summary field on the Work Order record.