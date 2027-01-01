---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26d3abe49aed7a63932307554bb5f95b761cd6c144dc3d5d7e61c5787d98a78d
title: Repeat Stages In a Therapy Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_orchestration_repeat_therapy_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_orchestration_repeat_therapy_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2e4e95c75a8e0b2e8c717013457e9e53e42b74e2cd3d41e1b886b82c955e709
description: "Advanced Therapy Orchestration helps you perform two types of flows: linear flows and non-linear flows that repeat stages. While linear flows are the norm, non-linear flows are built to intervene in situations when things don’t go according to plan."
products:
  - Life Sciences
release: "264"
---
# Repeat Stages In a Therapy Orchestration

Advanced Therapy Orchestration helps you perform two types of flows: linear flows and non-linear flows that repeat stages. While linear flows are the norm, non-linear flows are built to intervene in situations when things don’t go according to plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

In an ideal scenario, the orchestration workflow starts at the first stage of Apheresis, runs through all the care program enrollee work orders steps and tasks. The user who is assigned a task logs in to the Advanced Therapy Management app, and performs the task. The next user then logs in to perform the consecutive task and so on. This way all the stages, steps, and tasks are performed in a linear order.

But what happens when a therapy stage fails? For example, what if a manufactured personalized medicine doesn’t meet quality assurance (QA) and apheresis has to be redone?

The patient’s therapy orchestration doesn’t stop. Advanced Therapy Management offers non-linear flows that can repeat stages. In these non-linear flows, Therapy Orchestration is used with Multi-Step Scheduling to reschedule slots and rerun the orchestration flow. In this preceding example where Apheresis has to be repeated, the Therapy Orchestration workflows are reset to the beginning of the Apheresis stage and generates new tasks that are assigned to the same users. The information generated in the second round of Apheresis is captured separately.

#### See Also

- [Repeat a Stage in a Therapy Orchestration](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_orchestration_repeat_a_stage_in_therapy_orchestration.htm&type=5&language=en_US)