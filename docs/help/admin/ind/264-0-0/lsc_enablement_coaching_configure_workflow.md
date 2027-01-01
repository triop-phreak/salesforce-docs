---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6cf025c0941ef5020ce26c1763904334811936dd3d63ade92c1632860a8d6af
title: Configure Workflow for Enablement Coaching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_configure_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_configure_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20f5e55a15218e80c52f63365a7ba6d2216d3bc87356f98e87879896a8dd6e19
description: Configure Workflow actions and paths to control the Enablement Coaching lifecycle. Include the separate active path without conditions that mobile record creation requires.
products:
  - Life Sciences
release: "264"
---
# Configure Workflow for Enablement Coaching

Configure Workflow actions and paths to control the Enablement Coaching lifecycle. Include the separate active path without conditions that mobile record creation requires.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Create Update Record Actions

Create workflow actions that move Enablement Coaching events through their lifecycle statuses.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Workflow Configurations**, and then select **Workflow Actions**.
3. Click **New**, and complete the required fields.

    
| Action name | Button label | Object | Field | New field value |
| --- | --- | --- | --- | --- |
| Move to Self Evaluation | Move to Self Evaluation | Enablement Coaching | Status | SelfEvaluation |
| Move to Evaluation In Progress | Move to Evaluation In Progress | Enablement Coaching | Status | InReview |
| Finish | Finish | Enablement Coaching | Status | Finished |
| Cancel | Cancel | Enablement Coaching | Status | Cancelled |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note For each action, select **Update Record Action**, enter the values exactly as shown in the table, and save the action.

## Create Open Component Actions

Create workflow actions that open the components for finalizing and acknowledging evaluations.

1. In **Workflow Actions**, select **New**.
2. Select **Open Component Action**.
3. Create Finalize Evaluation with button label **Finalize Evaluation** for Enablement Coaching.
4. Set Component Name to industries\_ls\_commercial:FinalizeEvaluationModal.
5. Save the action.
6. Create Acknowledge with button label **Acknowledge** for Enablement Coaching.
7. Set Component Name to industries\_ls\_commercial:acknowledgeEvaluationModal.
8. Save the action.

## Configure the Workflow Path

Define and activate the stages, actions, conditions, and record access for the Enablement Coaching workflow.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Workflow Configuration**, and then select **Workflow Paths**.
3. Click **New**, and give the workflow path a name.
4. For Object, select **Enablement Coaching**.
5. For Field API Name, select **Status**.
6. Click **Continue**.
7. Select the Planned stage.
8. Under Stage Operations, click the plus icon.
9. For Operation Name, enter Move to Self Evaluation.
10. For Priority, enter 1.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note When multiple stage operations apply to a record, the highest priority operation takes precedence, and users are granted those permissions. A lower value signifies a higher priority.
11. Save your changes.
12. Under Stage Operation Conditions, click the plus icon.
13. Add these conditions:
    
      
    | Field | Operator | Value |
    | --- | --- | --- |
    | IsSelfEvaluationEnabled | Equals | True |
    | LoggedInAttendeeRole | Equals | Coach |
14. Select the Stage Operation Actions tab.
15. From the Add Actions menu, select **Update Record**.
16. Select the Move to Self Evaluation and Cancel actions.
17. Similarly add the following operations, operations conditions, and operation actions.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:17.46031746031746%">
                <col style="width:22.222222222222218%">
                <col style="width:9.523809523809522%">
                <col style="width:25.396825396825395%">
                <col style="width:25.396825396825395%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221577e554">Stage</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221577e557">Stage Operation Name</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221577e560">Priority</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221577e563">Stage Operation Conditions</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221577e566">Stage Operation Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e554 ">Planned</td>

                  <td data-label="Stage Operation Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e557 ">Move to Evaluation In Progress</td>

                  <td data-label="Priority" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e560 ">2</td>

                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 "><strong>Field</strong>: IsSelfEvaluationEnabled <strong>Operator</strong>: Equals <strong>Value</strong>:
                    False</td>

                  <td data-label="Stage Operation Actions" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e566 ">Move to Evaluation In Progress</td>

                </tr>
                <tr class="">
                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 "><strong>Field</strong>: LoggedInAttendeeRole <strong>Operator</strong>: Equals <strong>Value</strong>:
                    Coach</td>

                </tr>
                <tr class="">
                  <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e554 ">Self-Evaluation</td>

                  <td data-label="Stage Operation Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e557 ">Cancel</td>

                  <td data-label="Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e560 ">1</td>

                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 "><strong>Field</strong>: LoggedInAttendeeRole <strong>Operator</strong>: Equals <strong>Value</strong>:
                    Coach</td>

                  <td data-label="Stage Operation Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e566 ">Cancel</td>

                </tr>
                <tr class="">
                  <td data-label="Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d221577e554 ">Evaluation in Progress</td>

                  <td data-label="Stage Operation Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e557 ">Finalize Evaluation</td>

                  <td data-label="Priority" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e560 ">1</td>

                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 "><strong>Field</strong>: LoggedInAttendeeRole <strong>Operator</strong>: Equals <strong>Value</strong>:
                    Coach</td>

                  <td data-label="Stage Operation Actions" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e566 ">
                    <p>Finalize Evaluation Cancel </p>
                    <p style="margin-bottom:0;">To add the Finalize Evaluation action,
                      from the Add Actions menu, select <strong class="uicontrol">Open Component</strong> and then select
                      the action.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 "><strong>Field</strong>: IsAcknowledgementEnabled <strong>Operator</strong>: Equals <strong>Value</strong>:
                    True</td>

                </tr>
                <tr class="">
                  <td data-label="Stage Operation Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e557 ">Finish</td>

                  <td data-label="Priority" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e560 ">2</td>

                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 "><strong>Field</strong>: IsAcknowledgementEnabled <strong>Operator</strong>: Equals <strong>Value</strong>:
                    False</td>

                  <td data-label="Stage Operation Actions" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d221577e566 ">Finish</td>

                </tr>
                <tr class="">
                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 "><strong>Field</strong>: LoggedInAttendeeRole <strong>Operator</strong>: Equals <strong>Value</strong>:
                    Coach</td>

                </tr>
                <tr class="">
                  <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e554 ">Feedback Review</td>

                  <td data-label="Stage Operation Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e557 ">Acknowledge</td>

                  <td data-label="Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e560 ">1</td>

                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 "><strong>Field</strong>: LoggedInAttendeeRole <strong>Operator</strong>: Equals <strong>Value</strong>:
                    Employee</td>

                  <td data-label="Stage Operation Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e566 ">
                    <p>Acknowledge </p>
                    <p style="margin-bottom:0;">To add the Acknowledge action, from the Add Actions menu, select
                      <strong class="uicontrol">Open Component</strong> and then select the action.
                    </p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e554 ">Acknowledged</td>

                  <td data-label="Stage Operation Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e557 ">Finish</td>

                  <td data-label="Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e560 ">1</td>

                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 "><strong>Field</strong>: LoggedInAttendeeRole <strong>Operator</strong>: Equals <strong>Value</strong>:
                    Coach</td>

                  <td data-label="Stage Operation Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e566 ">Finish</td>

                </tr>
                <tr class="">
                  <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e554 ">Completed</td>

                  <td data-label="Stage Operation Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e557 ">Complete</td>

                  <td data-label="Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e560 ">1</td>

                  <td data-label="Stage Operation Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e563 ">None</td>

                  <td data-label="Stage Operation Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e566 ">None</td>

                </tr>
                <tr class="">
                  <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d221577e554 ">Cancelled</td>

                  <td data-label="Stage Operation Name" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d221577e557 d221577e560 d221577e563 d221577e566 ">None</td>

                </tr>
              </tbody>
            </table>
18. Save your changes.
19. Activate the workflow path.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The first action in the Planned stage shares the event with the coachee. At least one coachee is required for the action to run.

For more information, see [Workflows for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_overview.htm&language=en_US).