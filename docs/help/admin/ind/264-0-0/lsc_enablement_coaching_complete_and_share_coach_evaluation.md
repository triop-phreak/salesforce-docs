---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c38c49de34eec58775f84c18c8c018674a4e676d7bff90ec03b33a4ac73500e
title: Complete and Share a Coach Evaluation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_complete_and_share_coach_evaluation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_complete_and_share_coach_evaluation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a8c78acc7d2acd913515337548c71ba06d6481cc7f0d1acf20384d49dd14a35
description: Start the coaching workflow, record scores and response text, save drafts, and share final feedback. The applicable actions depend on the coachee's Self-Evaluation and Acknowledgement settings.
products:
  - Life Sciences
release: "264"
---
# Complete and Share a Coach Evaluation

Start the coaching workflow, record scores and response text, save drafts, and share final feedback. The applicable actions depend on the coachee's Self-Evaluation and Acknowledgement settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d160715e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d160715e68 ">To complete a coach evaluation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160715e68 ">Manage Enablement Coaching</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160715e68 ">Edit access to the assigned coach assessment response</td>

          </tr>
        </tbody>
      </table>

## Start the Workflow

Move a planned event to the correct evaluation stage based on the coachee’s self-evaluation settings.

1. From the App Launcher, find and select **Enablement Coachings**.
2. Select an enablement coaching event that’s in Planned status.
3. Verify whether a coachee is added to the enablement coaching.
4. Move the event to the next stage of the workflow.
    - If Self-Evaluation is off, click **Move to Evaluation In Progress**.
    - If Self-Evaluation is on, click **Move to Self Evaluation**.

## Save Evaluation Progress

Record your scores and responses as a coach, and save the evaluation as a draft without advancing the event.

1. From the App Launcher, find and select **Enablement Coachings**.
2. Open an enablement coaching event that’s either in Self-Evaluation or Evaluation in Progress status.
3. On the Assessments tab, select a score choice or enter responses for each applicable question.
4. Save your changes.

Saving preserves a draft without changing the event status. When the Total Score setting is on, the total score appears only after you submit the evaluation.

During self-evaluation, you can continue your assessment without access to the coachees’ current responses. After the coachee completes the self-evaluation, the event moves to the Evaluation in Progress status

## Share Final Feedback with Coachees

Finalize your evaluation to lock the responses and share the completed feedback with the coachee.

1. From the App Launcher, find and select **Enablement Coachings**.
2. Open an enablement coaching event that’s in the Evaluation in Progress status.
3. Review your scores and responses.
4. Record development plan information on the record page, if applicable.
5. Click **Finalize Evaluation**.

When Acknowledgement isn’t enabled, the event moves to Completed status. When Acknowledgement is enabled, it moves to Feedback Review status.