---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d259ea550aa7528f69cfed37fddb763bc1663ff51f62ae199e903a26d7c819e
title: Add Logic to Macros in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/macros_create_lightning_add_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.macros_create_lightning_add_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e25a40047437f2c69a96ee83f55e9a36e5058caf5bfab33558c8bd5d12e36c9
description: To control the execution of macro instructions in Lightning Experience, add logic with the Macro Builder. Create expressions with one or more conditions, and add instructions that execute when the expression is true.
products:
  - Service Cloud
release: "264"
---
# Add Logic to Macros in Lightning Experience

To control the execution of macro instructions in Lightning Experience, add logic with the Macro Builder. Create expressions with one or more conditions, and add instructions that execute when the expression is true.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87553e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87553e58 ">To view macros:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87553e58 ">Read on macros</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87553e58 ">To create and edit macros:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87553e58 ">Create AND Edit on macros</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87553e58 ">To create and run irreversible macros:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87553e58 ">Manage Macros That Users Can’t Undo</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Before you add expressions to your macro, sketch out the logic. You can build conditional expressions using IF, ELSEIF, and ELSE blocks. You can group and nest conditions within blocks and add multiple expressions.

1. On a record page in a Lightning app, click **Macros** in the utility bar.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note If you see the message “This page doesn’t support macros,” check that you’re on the record page for a supported object. You can’t run macros on list views.
2. Click **+** or **Create Macro**.
3. Enter a name, description, folder, and select the object that the macro applies to. Click **Save**.
4. Click **Edit Instructions**, which opens the Macro Builder.
    
    The first instruction is added based on the object that you selected in the Apply To field.
5. Click **Add Logic**.
    
    ![Logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/macros/macros_create_lex_builder_add_logic.png)
    
    An Expression Logic pane opens with an IF block. To add ELSE IF or ELSE blocks, use the Expression Logic dropdown menu (1). You can add multiple ELSE IF blocks after the IF block.
6. For each IF or ELSE IF block, configure conditions and instructions. Optionally, add an ELSE block with instructions for when the IF and ELSE IF conditions aren’t met.
    1. To add a description that helps support reps understand the expression, use the dropdown menu near the block title (2).
    2. Select when to take action (3).
        
        If your expression uses AND between conditions, select **All Conditions Are Met**. For example, take action when condition A is true AND condition B is true. If your expression uses OR, select **Any Conditions Are Met**.
    3. To add a condition, click **Add Condition**. To add a group of conditions, click **Add Group**.
        
        You can add up to 30 conditions or groups in your expression. When you add a group of conditions, a gray block (4) outlines the grouping. For each group, select when to take action.
    4. Define each condition using a field, an operator, and an optional comparison value (5).
        
        To compare a field to a value, use the operator EQUALS, DOES NOT EQUAL, CONTAINS, or DOES NOT CONTAIN. For example, Status EQUALS New is a condition for the case object.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
        
        Note The Macro Builder shows you the fields that you can use in a condition. Not all fields on every object are available.
7. Continue to add conditions, condition groups, blocks, and expressions as necessary.
    
    You can nest conditions too.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip If you nest conditions, we recommend that you limit nesting to three levels. Otherwise, the logic can be hard to understand when viewing or editing the macro. In addition, the more complex your logic, the longer it takes to evaluate conditions when you run your macro.
8. In each block, click **Add Instruction**, and add the instructions that execute when the conditions are met.
9. When you’re done with your macro, click **Save**. To return to the app, close the Macro Builder tab.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip After you create a macro with logic, run it to make sure that it works the way you want. Open the Macro utility, and test the macro in different conditions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example

You want to create a macro so that support reps can easily send an email when they open a new case. The email content varies according to the case priority, which matches the service response type: Gold, Silver, or Bronze. Regardless of the case status or priority, if the case is an SLA violation, the Gold level email is sent.

Here’s example logic for this macro.

```
IF [(Status equals New AND Priority equals High) OR (SLA Violation equals Yes)]
   {Send email with 'Case under Review: Gold' content}
ELSE IF (Status equals New AND Priority equals Medium)
   {Send email with 'Case under Review: Silver' content}
ELSE IF (Status equals New AND Priority equals Low)
   {Send email with 'Case under Review: Bronze' content}
```

In the IF block, a condition group defines the order in which multiple conditions are evaluated.

![Example logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/macros/macros_create_lex_builder_example_logic2.png)