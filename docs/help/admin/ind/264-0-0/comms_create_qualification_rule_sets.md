---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0df5571a5e7e1eb1e1c47d761c8eebe0c083fe6c1c588f951b461aa1404377b
title: Create Qualification Rule Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_qualification_rule_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_qualification_rule_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d8bcf099ded4fe286123b9a8b103bc5c12b6c12ba1e6c5e052ae971ceedc35c
description: Create qualification context rules as rule sets in Vlocity Product Console using reusable context rule components.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Qualification Rule Sets

Create qualification context rules as rule sets in Vlocity Product Console using reusable context rule components.

To create new qualification context rule sets:

1. Choose a context scope for the rule. If the context scope does not exist, create it. For more information about creating context scopes, see [Creating Context Scopes](https://help.salesforce.com/s/articleView?id=ind.comms_creating_context_scopes.htm&release=264.0.0&type=5 "If context scopes have not been created in your environment, you must create them before defining context rules. This process is performed once as part of the initial context rule setup.").
2. Choose a context dimension for the rule. If the context dimension does not exist, create it. For more information about creating context dimensions, see [Creating Context Dimensions](https://help.salesforce.com/s/articleView?id=ind.comms_create_context_dimensions.htm&release=264.0.0&type=5 "Context dimensions are variables that describe the values that can be used in a context rule condition.").
3. Choose a context rule to use in the rule set. If the context rule does not exist, create it. For more information about creating context rules, see [Creating Context Rules](https://help.salesforce.com/s/articleView?id=ind.comms_context_rules.htm&release=264.0.0&type=5 "Context rules determine when a rule set applies in Industries Cart. Context rules are analogous to entity filters in the advanced rules framework.").
4. Create a qualification rule set.
    1. In Vlocity Product Console under **Rules**, click the create icon next to Rule Set.
    2. In the **New Rule Set** dialog box, enter the following information:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223708e106">
                      <p style="margin-bottom:0;">Property</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223708e112">
                      <p style="margin-bottom:0;">Sample Value</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223708e118">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e106 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e112 ">
                      <p style="margin-bottom:0;">String value</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e118 ">
                      <p style="margin-bottom:0;">The name of the rule set. This name is displayed in rule selection dialog boxes and in related lists when assigned to products, promotions, price lists, price list entries, and pricing adjustment objects.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e106 ">
                      <p style="margin-bottom:0;">Rule Type</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e112 ">
                      <p style="margin-bottom:0;">
                        <kbd>Qualification</kbd>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e118 ">
                      <p style="margin-bottom:0;">The rule type property controls how a rule set is used in Industries Cart. This property determines whether a rule set is a qualification rule set, a penalty rule set, or an evaluation rule set.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e106 ">
                      <p style="margin-bottom:0;">Rule Purpose</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e112 ">
                      <p style="margin-bottom:0;">n/a</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e118 ">
                      <p style="margin-bottom:0;">This field is not currently used by the rules engine.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e106 ">
                      <p style="margin-bottom:0;">Expression Mode</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e112 ">
                      <p style="margin-bottom:0;">AND | OR | Custom | If Else IF</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e118 ">
                      <p>Expression Mode is used when there are multiple context rules contained in the rule set. It describes how the rules engine compiles the child context rules into a logical expression. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_expression_modes_and_custom_expressions.htm&amp;release=264.0.0&amp;type=5" title="When a rule set contains more than one child context rule, you must use the expression mode to specify how the rules engine combines the child rules into a logical expression.">Child Rules and Expression Modes</a>.</p>
                      <p style="margin-bottom:0;">The <code>If</code> Expression mode is not used with qualification rule sets.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e106 ">
                      <p style="margin-bottom:0;">Expression</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e112 ">
                      <ul>
                        <li>
                          <p>Use AND and OR operators to create custom expression</p>
                        </li>

                        <li>
                          <p>Refer to child context rules using rule codes</p>
                        </li>

                        <li>
                          <p>Use spaces to delimit each rule code</p>
                        </li>

                        <li>
                          <p>Use parentheses to sequence order of operations for the expression</p>
                        </li>

                        <li>
                          <p>Expressions are case-sensitive</p>
                        </li>

                      </ul>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e118 ">
                      <p style="margin-bottom:0;">Expression is used when Expression mode is Custom, to enable you to specify a custom logical expression. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_expression_modes_and_custom_expressions.htm&amp;release=264.0.0&amp;type=5" title="When a rule set contains more than one child context rule, you must use the expression mode to specify how the rules engine combines the child rules into a logical expression.">Child Rules and Expression Modes</a>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e106 ">
                      <p style="margin-bottom:0;">Failure Message</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e112 ">
                      <p style="margin-bottom:0;">String value</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e118 ">
                      <p style="margin-bottom:0;">This message is displayed in the Disqualified subtab of Industries Cart when the rule set is applied to a product or a promotion. If the rule set is applied to a pricing adjustment, it is displayed as a toast message in Industries Cart. It is not used when applied to a price list or price list entry. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_failure_messages.htm&amp;release=264.0.0&amp;type=5" title="When creating context rules, you can create failure messages for the following entities: rule sets, context rules, and rule conditions.">Failure Messages</a>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e106 ">
                      <p style="margin-bottom:0;">Header Rule</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e112 ">
                      <p style="margin-bottom:0;">Select a context rule using the <strong class="uicontrol">Header Rule Lookup</strong> dialog.</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e118 ">
                      <p style="margin-bottom:0;">Enables you to specify a Header Rule for the rule set. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_header_rule.htm&amp;release=264.0.0&amp;type=5" title="To configure which rule is executed first when you have multiple children rules in a rule set, you can specify one of the rules as the header rule. If the header rule does not pass, processing stops on the entire rule set. Using header rules enables you to optimize rule set evaluation.">Header Rule</a>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e106 ">
                      <p style="margin-bottom:0;">Effective Start Date</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e112 ">
                      <p style="margin-bottom:0;">Select a date</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e118 ">
                      <p style="margin-bottom:0;">The start date of the period during which the rule set will be effective.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e106 ">
                      <p style="margin-bottom:0;">Effective End Date</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e112 ">
                      <p style="margin-bottom:0;">Select a date</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e118 ">
                      <p style="margin-bottom:0;">The end date of the period during which the rule set will be effective.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    3. Click **Save**.
    4. In the sidebar, click **Children Rules**.
    5. In the **Children Rules** facet, click **New Child Rule**.
    6. Enter values for the property fields:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223708e442">
                      <p style="margin-bottom:0;">PropertyField Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223708e448">
                      <p style="margin-bottom:0;">Sample Value</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223708e454">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="PropertyField Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e442 ">
                      <p style="margin-bottom:0;">Rule</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e448 ">
                      <p style="margin-bottom:0;">Select a context rule using the <strong class="uicontrol">Entity Filter Lookup</strong> dialog box.</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e454 ">
                      <p style="margin-bottom:0;">Specifies the child context rule to include in the rule set.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="PropertyField Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e442 ">
                      <p style="margin-bottom:0;">Sequence</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e448 ">
                      <p style="margin-bottom:0;"><kbd>10</kbd> | <kbd>20</kbd> |<kbd> 30</kbd> ...</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e454 ">
                      <p style="margin-bottom:0;">Specifies the child rule sequence. Use a sequence of 10, 20, 30, etc. to allow for easier sequence changes in future.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="PropertyField Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e442 ">
                      <p style="margin-bottom:0;">Action Taken</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e448 ">
                      <p style="margin-bottom:0;">
                        <kbd>Qualify</kbd>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e454 ">
                      <p style="margin-bottom:0;">By default only <kbd>Qualify</kbd> will work. We currently don't support any other input values for the Action Taken field.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="PropertyField Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e442 ">
                      <p style="margin-bottom:0;">Context Action</p>
                    </td>

                    <td data-label="Sample Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e448 ">
                      <p style="margin-bottom:0;">n/a</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223708e454 ">
                      <p style="margin-bottom:0;">Context Action is not used when Action Taken is <kbd>Qualify</kbd> or <kbd>Do Not Qualify</kbd>.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    7. Save your work.

This procedure creates a new qualification rule set. The next step is to assign it to a product, promotion, price list, price list entry or pricing adjustment object.

- **[Qualification Rules - Assigning](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules___assigning.htm&release=264.0.0&type=5)**  
    There are multiple ways to assign rule sets with qualification rules.
- **[Qualification Rules - Deleting](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules___deleting.htm&release=264.0.0&type=5)**  
    There are multiple ways to delete rule sets with qualification rules.
- **[Creating a Qualification Rule to Disable Pricing Adjustments](https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_qualification_rule_to_disable_pricing_adjustments.htm&release=264.0.0&type=5)**  
    In some implementations, you might want to prevent users from making manual pricing adjustments. You can configure the card templates of Industries Cart to remove this capability, or you can create a context rule to not allow pricing adjustments.
- **[Qualification Rules for Pricing Adjustments - Assigning or Deleting to the AdjustmentData Virtual Object](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_pricing_adjustments___assigning_or_deleting_to_the_adjustmentdata_virtual_object.htm&release=264.0.0&type=5)**  
    To assign a qualification context rule to the AdjustmentData virtual object, follow these steps.