---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85a734ef69912bc696b72d139afa99c551959a0abc3150c836aabc215900f000
title: Other Paths to Take
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_other_paths_to_take_182024.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_other_paths_to_take_182024.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3197cb131a55124a10d09bf1ba7de82817852dfd72de1b373ed2de1dd2a75b2
description: To perform other tests, change something, run the State Model again, and see if the results are what you expect. Here are some suggested changes and the expected results.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Other Paths to Take

To perform other tests, change something, run the State Model again, and see if the results are what you expect. Here are some suggested changes and the expected results.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62931e24">
            <p style="margin-bottom:0;">Change</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62931e29">
            <p style="margin-bottom:0;">Expected Result</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d62931e24 ">
            <p style="margin-bottom:0;">Assign an F grade.</p>
          </td>
          <td data-label="Expected Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d62931e29 ">
            <p style="margin-bottom:0;">The State Model ends in the <strong class="uicontrol">Failed</strong> state.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d62931e24 ">
            <p style="margin-bottom:0;">Change the grade before clicking the <strong class="uicontrol">Completed</strong> state.</p>
          </td>
          <td data-label="Expected Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d62931e29 ">
            <p style="margin-bottom:0;">The State Model transitions directly from the <strong class="uicontrol">Enrolled</strong> state to the <strong class="uicontrol">Completed</strong> state.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d62931e24 ">
            <p style="margin-bottom:0;">Run one test each with B, C, and D grade assignments.</p>
          </td>
          <td data-label="Expected Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d62931e29 ">
            <p style="margin-bottom:0;">Emails are sent successfully and list the correct grades.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d62931e24 ">
            <p style="margin-bottom:0;">Make the Contact inactive.</p>
          </td>
          <td data-label="Expected Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d62931e29 ">
            <p style="margin-bottom:0;">The State Model can't progress past the <strong class="uicontrol">Incomplete</strong> state regardless of the assigned grade.</p>
          </td>
        </tr>
      </tbody>
    </table>

## What's Next

This is the last task in the current and parent workflows. After you have learned the basics of how to create a State Model, you can learn about additional State Model features and more complex industry-specific State Models.

- More complex State Transition Rule examples — see [State Transition Rule Examples](https://help.salesforce.com/s/articleView?id=ind.os_state_transition_rule_examples_182085.htm&release=264.0.0&type=5 "There are many ways to use expressions to reference base object and linked object fields in State Transition Rules.").
- How to use an On Creation Action if a State Model requires initialization when a new base object record is created — see [Workflow for Using a Trigger and an On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_using_a_trigger_and_an_on_creation_action_182167.htm&release=264.0.0&type=5 "You can configure a trigger to perform initialization tasks when a new base object record is created. A common initialization task, available in Spring '20 and later releases, is to process an On Creation Action associated with the State Model Version. Other initialization tasks are possible. For example, a trigger for Application__c records sets the initial state of the associated State Model to the Submitted state.").
- How to automate a state transition and its action using a scheduled batch job — see [Automatic State Model Transitions](https://help.salesforce.com/s/articleView?id=ind.os_automatic_state_model_transitions_182521.htm&release=264.0.0&type=5 "In Spring '20 and later releases, you can automate state transitions in your State Model. This makes manually clicking on a state to advance to it unnecessary, although it's still an option.").
- How to set up caching for State Model data — see [Workflow for Setting Up Caching for State Models](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_setting_up_caching_for_state_models_182577.htm&release=264.0.0&type=5 "Using the Salesforce Platform Cache to store frequently accessed, infrequently updated data saves round trips to the database and improves performance.").
- How to create a custom Apex class for State Transition Rule evaluation — see [Custom Rule Evaluator Class](https://help.salesforce.com/s/articleView?id=ind.os_custom_rule_evaluator_class_182732.htm&release=264.0.0&type=5 "If the Rule Evaluation Class Name and Rule Evaluation Method Name settings of the State Model Version are blank, a default algorithm evaluates the State Transition Rules.").