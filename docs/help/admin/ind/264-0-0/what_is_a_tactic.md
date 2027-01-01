---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 896eb6346347af92dc7da5ff013765848c814abefbfa2f26f828a3779cbf312f
title: Understand Tactics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/what_is_a_tactic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.what_is_a_tactic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d18f9f853a84479c34ff3ac90b326bb89285b8543c0e9b8467e43a8b3eb18729
description: A tactic describes an action or procedure as a step while executing a promotion. Tactics are executable parts of promotions and the lowest items that you can implement within a campaign.
products:
  - Consumer Goods
release: "264"
---
# Understand Tactics

A tactic describes an action or procedure as a step while executing a promotion. Tactics are executable parts of promotions and the lowest items that you can implement within a campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Execute promotions by using several tactics, subdivided into types, such as various displays, advertisements, and consumer price reductions. You can also specify allowances and other retail price reductions. Ensure that you create tactic types with tactic templates. To maintain different attributes for different tactic types, you can show each template with a different user interface.

- **[Create a Tactic Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_tactic_template.htm&release=264.0.0&type=5)**  
    You can create a tactic template by cloning an existing tactic template.
- **[Enable Copying Manual Inputs](https://help.salesforce.com/s/articleView?id=ind.tpm_task_enable_duplicating_manual_inputs.htm&release=264.0.0&type=5)**  
    Select Copy Manual Input on a tactic template so manual inputs, which aren't copied by default, are included when tactics that use the template are duplicated.
- **[Assign a Promotion Template to a Tactic Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_assign_a_promotion_template_to_a_tactic_template.htm&release=264.0.0&type=5)**  
    The Promotion Templates related list shows the list of promotion templates that are assigned to the tactic template. To create tactics while creating promotions by using a promotion template, you can use only those tactic templates that are assigned to a promotion template.
- **[Assign a Fund Template to a Tactic Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_assign_a_fund_template_to_a_tactic_template.htm&release=264.0.0&type=5)**  
    View the list of all fund templates that are assigned to a tactic template from the Fund Templates related list. When adding a record or editing an existing record, you can configure one of the assigned templates as the default fund template.
- **[View Tactic Product Conditions](https://help.salesforce.com/s/articleView?id=ind.tpm_task_view_tactic_product_conditions.htm&release=264.0.0&type=5)**  
    View the tactic product conditions that the system generates for a tactic's configured products, including any time constraints applied during calculation.
- **[Error and Exception Handling during Fund Auto-Determination](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_error_and_exception_handling.htm&release=264.0.0&type=5)**  
    Review the errors and exceptions that can occur during fund auto-determination when you save or close Smart UI promotions with the anchor type set to Customer or Customer Product.