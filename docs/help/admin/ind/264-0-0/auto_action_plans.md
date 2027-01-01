---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cb36d6221071186f317a9e7d2622352e97e2fb36635c314d1225b2047d3f93f
title: Design Action Plans in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_action_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_action_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ba3d28c2127992a7c63c8f01a7ad9743ca54942794c2cd59ddf6f98e03893b6
description: Capture tasks for business processes with action plans. Automate the sequences of repeatable tasks in action plan templates. Enhance collaboration and productivity by automatically assigning owners and deadlines to tasks. Perform specific client engagement through regular check-ups, business milestones, and sales promotion tasks.
products:
  - Automotive
release: "264"
---
# Design Action Plans in Automotive Cloud

Capture tasks for business processes with action plans. Automate the sequences of repeatable tasks in action plan templates. Enhance collaboration and productivity by automatically assigning owners and deadlines to tasks. Perform specific client engagement through regular check-ups, business milestones, and sales promotion tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70248e72">Target Object </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70248e75">purpose</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70248e78">Tasks</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Target Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e72 ">Business Milestone</td>

          <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e75 ">An action plan for tasks to be performed by service agents when the milestone is of
            type Bankruptcy</td>

          <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e78 "><a name="auto_action_plans__ul_rst_d3j_zbc"><!-- --></a>
            <ul id="auto_action_plans__ul_rst_d3j_zbc">
              <li>Send emails to inform the stakeholders</li>

              <li>Freeze non-essential expenditures</li>

              <li>Develop reorganization plans</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Target Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e72 ">Fleet</td>

          <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e75 ">An action plan for the tasks to be performed by a fleet manager</td>

          <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e78 "><a name="auto_action_plans__ul_bpl_23j_zbc"><!-- --></a>
            <ul id="auto_action_plans__ul_bpl_23j_zbc">
              <li>Schedule regular servicing for vehicles in the fleet</li>

              <li>Track monthly fuel consumption</li>

              <li>Monitor the number of accidents</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Target Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e72 ">Opportunity</td>

          <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e75 ">An action plan for tasks to be performed by a sales agent</td>

          <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e78 "><a name="auto_action_plans__ul_vdj_f3j_zbc"><!-- --></a>
            <ul id="auto_action_plans__ul_vdj_f3j_zbc">
              <li>Schedule regular follow-up calls</li>

              <li>Offer test drives</li>

              <li>Share targeted ads with leads</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Target Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e72 ">Person Life Event</td>

          <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e75 ">An action plan for tasks to be performed by service agents when the event is of type
            Relocation</td>

          <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e78 "><a name="auto_action_plans__ul_ijd_g3j_zbc"><!-- --></a>
            <ul id="auto_action_plans__ul_ijd_g3j_zbc">
              <li>Update the address</li>

              <li>Verify related documents</li>

              <li>Update vehicle registration</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Target Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e72 ">Vehicle</td>

          <td data-label="purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e75 ">An action plan for tasks to be performed before the delivery of a vehicle</td>

          <td data-label="Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e78 "><a name="auto_action_plans__ul_kt5_44y_bdc"><!-- --></a>
            <ul id="auto_action_plans__ul_kt5_44y_bdc">
              <li>Update ownership and related details</li>

              <li>Check the last odometer reading</li>

              <li>Inspect the condition of parts</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

For detailed setup and configuration steps, see [Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&type=5&language=en_US).