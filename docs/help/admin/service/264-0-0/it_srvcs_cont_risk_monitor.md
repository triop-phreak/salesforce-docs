---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 847b5249cc806b460aa4a287c8c98b3fa4414f668ffbbc25ffd4a0ab61f04e19
title: Continuous Risk Monitoring for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cont_risk_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cont_risk_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27f1b5d20ed07a9c04a0da3d84311175e677209254d82f8644139cee8fc99936
description: Background agents continuously watch your IT environment and your controls, flagging new risks and re-running evaluations the moment something changes, so your team always works from a current view of the risk landscape.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Continuous Risk Monitoring for IT Compliance

Background agents continuously watch your IT environment and your controls, flagging new risks and re-running evaluations the moment something changes, so your team always works from a current view of the risk landscape.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with AI IT Compliance add-on.</td></tr></tbody></table>

## How Record Updates Trigger Background Agents

The agent monitors records mapped to each risk and starts a new evaluation when it detects one of these changes.

- A new version of a mapped policy clause is activated and the previous version is retired.
- A mapped control rolls forward to a new version, or is marked as ineffective.
- A new scope item—such as a vendor, business unit, configuration item, or asset—is linked to the risk.
- A new child scenario is added under a parent risk.

Each trigger produces its own independent Risk Evaluation record, even when multiple triggers occur on the same risk at the same time. If a single change affects more risks than your configured guardrail threshold allows, the agent pauses and sends an in-app notification so your team can evaluate those risks manually.

## How the Agent Runs the Evaluation

Once a trigger is detected, the agent runs the following steps, grounding each one in your existing risk data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124500e105">Step</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124500e108">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e105 ">Create the evaluation</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e108 ">The agent assesses how the change affects the risk and creates a Risk
              Evaluation record in Draft status. The evaluation is named following the format
              [Auto] Assess Impact of [Trigger Type]: [Record Name]—for example, [Auto] Assess
              Impact of Policy Clause: Retention Schedule_V2. The Description field summarizes
              what changed and why a fresh evaluation is needed.</td>

          </tr>
          <tr class="">
            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e105 ">Send a survey</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e108 ">The agent selects the most relevant survey template and sends it to the
              relevant stakeholders with a note explaining why their input is needed. If no
              matching template is found, the agent skips this step and moves directly to
              treatment.</td>

          </tr>
          <tr class="">
            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e105 ">Recalculate scores</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e108 ">When responses are received—or the due date passes for a risk assessment,
              whichever is earlier—the agent recalculates likelihood and impact using your active
              scoring expression set and updates the evaluation record.</td>

          </tr>
          <tr class="">
            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e105 ">Recommend a treatment</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e108 ">Based on the new scores and existing controls, the agent sets a treatment
              type—Mitigate, Accept, Transfer, or Avoid—and writes a brief rationale.</td>

          </tr>
          <tr class="">
            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e105 ">Attach an action plan</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d124500e108 ">
              <p style="margin-bottom:0;">If the treatment is Mitigate, the agent attaches the published Mitigate
                Action Plan Template with all its tasks to the evaluation record to create a new
                action plan.</p>
              <p style="margin-bottom:0;">The template must be in Published status. It is deployed via Setup
                and requires an admin to publish it manually. If no published template is found, the
                flow ends without creating an action plan.</p>
            </td>

          </tr>
        </tbody>
      </table>

The agent grounds its analysis in the most recent completed evaluation for the risk, the updated record, and the related controls and policies.

## How Teams Track Agent Activity

The agent posts an update at each step to both the Risk record and the Risk Evaluation record's feed, giving your team a full audit trail on either record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Add the Feed component to your Risk Evaluation and Risk page layouts to see these posts. Feed Tracking is enabled by default on both objects, but posts only render when the Feed component is on the layout.

These are the types of posts that the agent shares on the feed based on the step executed.

- "Automated signal detected from \[Trigger Name\]. A new evaluation assessment has been drafted."
- "Risk Assessment sent to @\[Stakeholder\] with due date as \[Date\]."
- "Likelihood and Impact re-computed. cc: @\[Risk Owner\], to review."
- "Treatment type is suggested as \[Treatment Type\]. Please review the evaluation summary."
- "A treatment plan was created with tasks. \[Treatment Plan Name\]."

## How Human Decisions Work with Background Agents

The agent handles data gathering and scoring, but the steps that carry compliance and audit weight stay with the risk manager. These tasks are carefully supervised by the compliance team.

- The agent uses the updated policy clause or control for analysis but doesn't remap it to the risk. The risk manager makes the mapping decision so the audit trail reflects a human-driven impact assessment.
- The evaluation stays in Draft status and the risk manager reviews and moves it forward. The agent's output is a starting point, not a final answer.
- The risk manager has full control over the suggested treatment type and action plan tasks.

![Scenario: Data retention policy tightened from 1 year to 30 days](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Scenario: Data retention policy tightened from 1 year to 30 days

Cumulus Bank's compliance team manages a risk Failure to Purge Data after Retention Period. The risk tracks the potential for regulatory penalties if customer data is not deleted on schedule.

The existing posture before the change:

- The risk is mapped to Retention Schedule\_V1, a policy clause requiring customer data to be deleted after one year.
- A completed Q1 evaluation rates the risk with Medium likelihood and Medium impact.
- A control DC\_01\_Data\_Retention\_Customer\_Content\_V1 is active and mapped to the risk, reducing the residual score.
- Overall, the risk is treated as Mitigated and closed for the quarter.

The compliance team publishes Retention Schedule\_V2, which tightens the deletion window from 1 year to mandatory 30-day deletion. Retention Schedule\_V1 is retired. The existing control, DC\_01, still enforces a 1-year deletion schedule and no longer satisfies the new clause.

The background agent is triggered by the new active policy clause mapped to the risk and these steps are performed automatically.

- A new risk evaluation, \[Auto\] Assess Impact of Policy Clause: Retention Schedule\_V2, with a description summarizing the change from 1-year to 30-day deletion and the compliance gap, is created. The evaluation is set to Draft status.
- An assessment survey is sent to the control owner of DC\_01 and the assigned risk manager, asking them to evaluate whether the current control still meets the updated requirement.
- When responses come in confirming that DC\_01's deletion schedule has not been updated, the system recalculates the scores to High likelihood and Very High impact and updates the evaluation record.
- The treatment type for the risk is set to Mitigate and the Mitigate Action Plan Template with tasks to update the deletion schedule in DC\_01 is attached to the risk evaluation.

The risk manager opens the evaluation, reviews the agent's analysis and the survey responses, confirms the treatment type, and assigns the action plan tasks to the control owner to update DC\_01 to enforce 30-day deletion. The risk manager then maps Retention Schedule\_V2 to the risk manually to update the audit trail.