---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1c0f866598b0deb038f2f219eb912351124d22a8974390ee7c51058957ae2ce
title: Action Plans for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_action_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_action_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4f6f03ea7e48128a2fa2f886e3c42555f6eea417dc384c2e47c7bd396ca17be
description: Design action plan templates to capture and automate repeatable tasks for business processes, such as major incident response or change implementation. Enhance collaboration and productivity by automatically assigning tasks, owners, and deadlines, ensuring consistent execution and efficient service delivery.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Action Plans for IT Services

Design action plan templates to capture and automate repeatable tasks for business processes, such as major incident response or change implementation. Enhance collaboration and productivity by automatically assigning tasks, owners, and deadlines, ensuring consistent execution and efficient service delivery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Define the business context of an action plan template through a target object and store necessary context details in a target record. Assign a user, a queue, or an action plan creator to each task. When you create an action plan from a template, the task's priority, duration, assignment, and other details are carried over from the template to the action plan.

Here are some examples of using Action Plans for some target objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17731e78">TARGET OBJECT</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17731e81">PURPOSE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17731e84">TASKS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="TARGET OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e78 ">Incident</td>

          <td data-label="PURPOSE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e81 ">An action plan for tasks to be performed by IT fulfillers and managers when
            proposing a major incident candidate.</td>

          <td data-label="TASKS" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e84 ">
            <ul>
              <li>Send immediate stakeholder broadcast.</li>

              <li>Initiate swarm channel and assemble major incident team.</li>

              <li>Document resolution summary by using Agentforce.</li>

              <li>Validate affected and impacted configuration items (CIs).</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="TARGET OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e78 ">Problem</td>

          <td data-label="PURPOSE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e81 ">An action plan for tasks to be performed by problem fulfillers before root cause
            analysis.</td>

          <td data-label="TASKS" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e84 ">
            <ul>
              <li>Investigate and diagnose root cause.</li>

              <li>Draft known error article and document any workarounds.</li>

              <li>Evaluate permanent fix requirement.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="TARGET OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e78 ">Change Request</td>

          <td data-label="PURPOSE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e81 ">An action plan for tasks to be performed by change fulfillers before
            implementation.</td>

          <td data-label="TASKS" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e84 ">
            <ul>
              <li>Obtain Change Advisory Board authorization.</li>

              <li>Schedule change implementation.</li>

              <li>Execute implementation and verify.</li>

              <li>Conduct post-implementation review (PIR).</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="TARGET OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e78 ">Release</td>

          <td data-label="PURPOSE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e81 ">An action plan for tasks to be performed by release managers and release group
            for a major release before approval.</td>

          <td data-label="TASKS" class="slds-cell-wrap" style="vertical-align:top;" headers="d17731e84 ">
            <ul>
              <li>Verify CI impact.</li>

              <li>Obtain final advanced approval.</li>

              <li>Conduct quality assurance.</li>

              <li>Upload documentation.</li>

              <li>Schedule PIR.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

For detailed setup and configuration steps, see [Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&type=5&language=en_US).