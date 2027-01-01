---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bf72009778e24769abced0cf705bd32dae5509d4b95501e464f1314803ddc11
title: Create a Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_process_rule_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_process_rule_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69766749b570cbd267e609d7df2957bc96a519e08bc5275d15a7cc0e6a5cc993
description: Define a business scenario to process transaction journals in a rule. You can associate a rule with a promotion to ensure that transaction journals are only processed by the rule during the promotion period. A rule contains conditions and actions that help you design your business scenario.
products:
  - Loyalty Management
release: "264"
---
# Create a Rule

Define a business scenario to process transaction journals in a rule. You can associate a rule with a promotion to ensure that transaction journals are only processed by the rule during the promotion period. A rule contains conditions and actions that help you design your business scenario.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78539e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e70 ">To create a loyalty program process rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e70 ">
              <p>Loyalty Management permission set</p>
              <p>Edit access on Loyalty Program and other required objects</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

A loyalty program process can have a maximum of 50 active rules.

1. On a Loyalty Program, click the **Loyalty Process** tab.
2. Click the program process for which you want to create the rule.
3. On the Loyalty Program Process Rules tab, click **New**.
4. Enter the values for these fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78539e152">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78539e155">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e152 "> Process Rule Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e155 "> Enter the name for the rule. Associate a promotion with the rule.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e152 ">Promotion</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e155 ">
                  <p>Select an inactive promotion for which you want this rule to run. </p>
                  <p style="margin-bottom:0;">If you select a
                    promotion, its start date, end date, and status are automatically populated in the
                    corresponding fields of the rule.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e152 ">Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e155 ">Select the status of the rule. Only active rules can process incoming transaction
                  journals.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e152 ">Start Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e155 ">Select the date from which you want the rule to start to process transaction
                  journals.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e152 ">End Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e155 ">Select the date on which you want the rule to stop to process transaction
                  journals.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e152 ">Previous Process Rule</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78539e155 ">
                  <p>Select the rule that processes transactions before the current rule. The
                    current rule is triggered after the previous rule completes processing
                    transaction journals.</p>
                  <p>This field helps you specify the sequence in which rules
                    process transaction journals.</p>
                  <p style="margin-bottom:0;">Auto-generated loyalty process rules for
                    quick promotions that use loyalty program process parameters always run after
                    all other loyalty process rules, regardless of the value in the Previous
                    Process Rule field. This ensures that parameter values are evaluated and
                    updated before they're used in the promotion.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

A program process contains two rules. One rule credits points worth 10% of the members' transaction amount. The other rule is associated with an end of year promotion and issues a voucher to the members if they transact during the promotion period.

Next, define the business scenario for your rule.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_warning.png)

Warning After you delete a rule, you can't undo the change. Ensure that you only delete rules that you no longer require to process transactions.

- **[Loyalty Program Process Rule Conditions](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_conditions.htm&release=264.0.0&type=5)**  
    A condition determines whether a transaction journal is eligible for an action. You can also create a condition group and define a set of conditions together. A condition can have a child action or a child condition.
- **[Loyalty Program Process Rule Actions](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_actions.htm&release=264.0.0&type=5)**  
    Trigger a range of actions for transaction journals that are processed by a rule. Depending on the business scenario of the rule, you can either trigger actions independent of any conditions or add actions as child steps of conditions.
- **[Add Conditions and Actions to a Rule](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_design.htm&release=264.0.0&type=5)**  
    Add conditions and actions in a rule to decide how you want a transaction journal to be processed by the rule. Use conditions to decide the transaction journals that you want the rule to process. Use actions to get information about the member, update member records, and run flows and standard type decision tables that are created by admins.
- **[Configure Loyalty Program Process Aliases](https://help.salesforce.com/s/articleView?id=xcloud.configure_loyalty_program_process_aliases.htm&release=264.0.0&type=5)**  
    Use aliases to quickly and easily specify object fields as resources. You can also use aliases for loyalty objects and fields instead of providing object-field relationships. To make loyalty aliases available as formula resources, define the formula in a rule condition.
- **[Loyalty Program Process Aliases](https://help.salesforce.com/s/articleView?id=xcloud.predefined_loyalty_program_process_aliases.htm&release=264.0.0&type=5)**  
    Field aliases correspond to the object fields that are used as variables in loyalty program process rules.