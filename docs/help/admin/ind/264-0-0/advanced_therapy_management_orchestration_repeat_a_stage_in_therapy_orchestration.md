---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f4db096c7d3b1409c4c86554a125d70027b8a99642da9b76b699890d5bb02eb
title: Repeat a Stage in a Therapy Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/advanced_therapy_management_orchestration_repeat_a_stage_in_therapy_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_orchestration_repeat_a_stage_in_therapy_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c635108535bed0df666b715dfedd17709f6632e312716df625573a7253cd857e
description: Therapy Orchestration not only helps you perform smooth orchestration runs, but also helps mitigate unexpected errors where a therapy stage has to be repeated.
products:
  - Life Sciences
release: "264"
---
# Repeat a Stage in a Therapy Orchestration

Therapy Orchestration not only helps you perform smooth orchestration runs, but also helps mitigate unexpected errors where a therapy stage has to be repeated.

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

Therapy Orchestration and Multi-Step Scheduling are used together in non-linear flows to reschedule slots and rerun the orchestration. The workflows are reset to the beginning of a therapy stage and executed again. You can repeat the chain of appointments from any stage of therapy and reassign a fresh set of tasks to the relevant stakeholders in each therapy step.

Consider a situation where a clinician notices that the biosample was destroyed at the time of transportation to the manufacturing lab. This means that Apheresis has to be repeated. The clinician immediately notifies the gene therapy coordinator.

![Appointment Slots tab with Reschedule Slots button highlighted when Manufacturing stage is in progress, and Apheresis stage is completed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_repeat_stage_flows.png)

As the gene therapy coordinator, you log into the Advanced Therapy Management app to reschedule the appointments, with Apheresis as the starting point. After you reschedule the appointments, the Apheresis clinician sees that the patient’s therapy orchestration has been reset to Apheresis in the Work Procedure Step Progression component. Each task is generated again and assigned to the relevant user.