---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21d08e61b0b1765a10b3c8bc06b56359916d8fc41bc2ec6473c1629c87ff9a77
title: Important State Transition Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_important_state_transition_settings_180855.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_important_state_transition_settings_180855.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 030a2013a5bdd33625c3dfe3f93f00cf3b824e79a6071451ec523db322c522f5
description: When creating State Transitions, it's important to specify default and alternate transitions and transition completion criteria.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Important State Transition Settings

When creating State Transitions, it's important to specify default and alternate transitions and transition completion criteria.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d228402e24">
            <p style="margin-bottom:0;">Setting</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d228402e29">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d228402e24 ">
            <p style="margin-bottom:0;">Default Transition</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d228402e29 ">
            <p>Default transitions define the "happy path" through the State Model. The Report Card State Model has two default transitions:</p>
            <ul>
              <li>
                <p>Enrolled to Completed — The student has completed the coursework.</p>
              </li>
              <li>
                <p>Completed to Passed — The student has met the criteria for passing the course and has been assigned an A, B, C, or D grade.</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d228402e24 ">
            <p style="margin-bottom:0;">Alternate</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d228402e29 ">
            <p>Alternate transitions define departures from the "happy path". The Report Card State Model has two alternate transitions:</p>
            <ul>
              <li>
                <p>Enrolled to Incomplete — The student hasn't completed enough of the coursework to earn a grade.</p>
              </li>
              <li>
                <p>Completed to Failed — The student hasn't met the criteria for passing the course and has been assigned an F grade.</p>
              </li>
            </ul>
            <p>If you don't explicitly define an alternate transition, the target state doesn't appear in the Vlocity State Transition component of the base object's record page unless you transition to it.</p>
            <p>If you do explicitly define an alternate transition, the target state appears on a drop-down list on the right end of the Vlocity State Transition component. This lets a user select the target state.</p>
            <p style="margin-bottom:0;" id="os_important_state_transition_settings_180855__uuid-ca230daf-eec2-d5df-0b59-877db9975458_para-idm261611355715406"><a name="os_important_state_transition_settings_180855__uuid-ca230daf-eec2-d5df-0b59-877db9975458_para-idm261611355715406"><!-- --></a>In the Report Card State Model, alternate transitions are explicitly defined. To see how this affects the Vlocity State Transition component, see <a href="https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_testing_a_state_model_181837.htm&amp;release=264.0.0&amp;type=5" title="Testing a State Model involves taking the &quot;happy path&quot; through the states, taking departures from this path, and testing every rule and action. If your State Model is especially complex, you can test it after creating all the rules, then test it again after creating the actions.">Workflow for Testing a State Model</a>.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d228402e24 ">
            <p style="margin-bottom:0;">State Transition Completion Criteria</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d228402e29 ">
            <p>Completion criteria define how multiple State Rules for the same State Transition are evaluated. You have two choices:</p>
            <ul>
              <li>
                <p>Any True — The transition occurs if at least one State Rule condition is true. This is the default.</p>
              </li>
              <li>
                <p>All True — The transition only occurs if all the State Rule conditions are true.</p>
              </li>
            </ul>
            <p style="margin-bottom:0;">All the State Transitions in the Report Card State Model Version are set to Any True.</p>
          </td>
        </tr>
      </tbody>
    </table>

## What's Next

[Create the State Transitions](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_transitions_180911.htm&release=264.0.0&type=5 "You create the default and alternate State Transitions for your State Model in the State Model Version.")