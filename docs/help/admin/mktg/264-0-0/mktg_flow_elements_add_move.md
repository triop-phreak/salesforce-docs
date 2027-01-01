---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec5c9afc57698b956e0330ff16cf24b472f94ff5b3042dd4d69148dcb8538d99
title: Add Structure and Logic to a Marketing Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_flow_elements_add_move.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_elements_add_move.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdcec1a4348ace5d46a668b14d632cb2910ac860f678048ca6f8892f6eb31b77
description: A marketing flow contains elements that represent certain actions along a customer's journey. To create the structure, you can add, remove, and move elements around the flow canvas. To customize the customer experience more, you can also add logic, such as branching paths and exit rule filters.
products:
  - Marketing
release: "264"
---
# Add Structure and Logic to a Marketing Flow

A marketing flow contains elements that represent certain actions along a customer's journey. To create the structure, you can add, remove, and move elements around the flow canvas. To customize the customer experience more, you can also add logic, such as branching paths and exit rule filters.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95971e52">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95971e52 ">To create and edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95971e52 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>OR</p>
              <p>View Flows and Create and
                Edit Flows user permissions</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Permissions to all elements in the
                flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95971e52 ">To add a decision element to a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95971e52 ">Add Decision Element to Flows</td>

          </tr>
        </tbody>
      </table>

In this topic:

- [Add and Move Elements](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_elements_add_move.htm&release=264.0.0&type=5 "To organize the steps in a customer journey, position flow elements on the canvas from top to bottom. Click an element to move it or to open its detail panel.")
- [Branch a Flow Path](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_elements_add_move.htm&release=264.0.0&type=5 "The Decision element creates a branch in your marketing flow, similar to an IF/ELSE statement in code. You configure one or more outcome paths, and any remaining records follow the default outcome path.")
- [Remove a User from a Flow](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_elements_add_move.htm&release=264.0.0&type=5 "To remove a customer from a flow when they meet certain conditions, apply an exit rule. An exit rule is like a filter that identifies people to remove from a flow. For example, you can create a rule that sends someone to the end of a flow after they renew a contract.")

## Add and Move Elements

To organize the steps in a customer journey, position flow elements on the canvas from top to bottom. Click an element to move it or to open its detail panel.

1. To add an element between two elements, hover over the circle and click **+**.
    
    ![The flow canvas showing the plus icon to add an element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_flows_add_element.png)
2. Select an element from the list.
3. In the panel, add a label and any other required information.
4. To move one element:
    1. Click the element that you want to move.
    2. Select **Cut Element**.
    3. In the new location, hover over the circle between two elements and click the plus sign that appears.
        
        The element appears in that location.
5. To copy and paste one element:
    1. Click the element that you want to copy.
    2. Select **Copy Element**.
    3. In the new location, hover over the circle between two elements and click the plus sign that appears. Then select **Paste 1 Element**.
6. To copy and paste multiple elements:
    1. Click **Select Elements** on the button bar.
    2. Click the plus sign for each element you want to copy.
    3. Click the clipboard icon on the button bar.
    4. In the new location, hover over the circle between two elements and click the plus sign that appears. Then select **Paste Elements**.
7. To delete an element, click the element, and then select **Delete Element**.

## Branch a Flow Path

The Decision element creates a branch in your marketing flow, similar to an IF/ELSE statement in code. You configure one or more outcome paths, and any remaining records follow the default outcome path.

To select record fields in a Decision outcome, first select a segment in the Start element. The system evaluates Decision outcomes in the order that they appear in the outcome list. For data graph resources, you can add nested condition groups, use aggregation functions on related numeric fields, and use date and calendar operators when the resource data type is date. For more operator behavior information, see [Flow Operators in Decision, Wait, and Collection Filter Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_condition.htm&type=5&language=en_US) and [Decision Flow Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_decision.htm&type=5&language=en_US).

1. On the flow canvas, add a Decision element.
2. Give the element an internal name.
3. Configure outcome conditions for each flow path.
4. To add another outcome and flow path, click the plus sign icon in the Outcome Order section.
5. To change the order flow follows to evaluate outcomes, drag and rearrange the outcome elements.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

Ursa Major Solar hosts an event at their industry convention. Account rep Lincoln wants to send a welcome email to contacts created after the conference and send a conference recap email to remaining contacts. In a flow with a series of messages, they add a decision element at the beginning of the flow canvas.

Then, Lincoln configure the Decision element.

- They label the Decision element New Conference Contact? and the first outcome Yes.
- For Condition Requirement to Execute Outcome, Lincoln selects **All Conditions are Met (AND)**.
- For the Resource, Lincoln selects **$Record > ssot\_\_Created Date\_\_c**.
- For the Operator, Lincoln selects **Greater Than or Equal to** and gives the Value the start date and time of the conference.
- For the default outcome, Lincoln changes the name to No, so that it’s clear on the canvas which path is which.

Then, Lincoln adds a Send Email Message element to each path, and selects the right message for each one. New contacts receive the welcome email and remaining contacts on the default outcome path receive an email with a recap of the conference. Lincoln notices an extra Wait element on the canvas, but they don't need it. Lincoln deletes the Wait element, and activates the flow.

They could also branch on recency with an expanded operator—for example, **Last Number of Days** with Value set to 7.

![A flow with the Decision element configuration panel open showing the configuration for the example scenario.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_flow_elements_branch.png)

When someone in the flow meets the condition for an outcome, they take that path. If an individual meets multiple outcome conditions, the flow takes the first one listed. If no outcome conditions are met, the flow follows the default outcome path.

## Remove a User from a Flow

To remove a customer from a flow when they meet certain conditions, apply an exit rule. An exit rule is like a filter that identifies people to remove from a flow. For example, you can create a rule that sends someone to the end of a flow after they renew a contract.

The flow evaluates the exit rules each time a user starts a flow or resumes a flow after a pause. You can add up to 10 exit rules to a flow. Create rule conditions based on global attributes of the flow or Data 360 data graph attributes, related attributes, or calculated insights. Available operators depend on the attribute’s data type. When you use a numeric attribute, you can use aggregation functions, such as Average, Sum, Max, or Min.

1. Open a flow for editing.
    - From a single email campaign, click the action menu, and then select **Edit Flow**.
    - From other campaigns, click **Edit Flow**.
    - From the Flows tab, click a row action menu, and then select **View Flow**.
2. In the Start node, click **Edit** next to the count of exit rules.
3. In the Exit Rules pane, click **Add Exit Rule**
4. Configure the exit rule.
    1. Enter a label.
    2. Use the default API name or enter a unique value without any spaces.
    3. Add conditions to determine when to end a flow for someone.
5. Configure the first condition of the exit rule.
    1. In the Resource field, select the attribute you want to filter on.
    2. Select an operator, such as **Contains**.
    3. Enter a value.
6. To add more conditions to the exit rule, click **Add Condition**.
7. To add more exit rules, click **Add Exit Rule**.
8. Save your work.