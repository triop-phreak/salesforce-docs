---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4af1d0a5e71f84b7ed445f5b5a58ae7f499d6deb10edde41af0cc47806bfd93
title: Split a Blueprint's Path in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_split_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_split_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73cd54b7f449833139aa064a2202ed6171467f3bbd5dac4f422b8eacd6e629c5
description: Route workflows down different paths based on field values from earlier stages. Use conditional branching when different inputs lead to different stages, approvals, or outcomes.
products:
  - Cross Cloud
release: "264"
---
# Split a Blueprint's Path in Regrello

Route workflows down different paths based on field values from earlier stages. Use conditional branching when different inputs lead to different stages, approvals, or outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d38144e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d38144e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Conditional Branching Works

By default, stages in a blueprint run in sequence: Stage 1 completes, then Stage 2 starts. Conditional branching changes that. You add conditions to a stage so it starts only when it meets specific criteria. Stages where conditions aren't met are skipped.

Conditions evaluate field values from earlier stages by using operators, such as `equals`, `greater than`, or `is empty`. You can combine multiple conditions with AND or OR logic, and group conditions together to create more complex rules. Learn more in [How Conditional Branching Works in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_conditional_branching.htm&release=264.0.0&type=5 "Learn how conditions on stages control which path a workflow follows and what happens when conditions are or aren't met.").

## When to Use Conditional Branching

Use conditional branching when a process has different approval paths based on dollar amount, risk level, or region, when some stages only apply to certain product types or supplier tiers, or when you want to skip optional stages when a field is blank.

## Setting Up and Using Conditional Branching

To add conditional branching to your blueprint, you define conditions on stages by using the Conditions tab in the blueprint. You can create simple conditions with a single rule or complex conditions that combine multiple rules with AND or OR logic. Learn the step-by-step process in [Configure Conditional Branching in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_conditional_branching_configure.htm&release=264.0.0&type=5 "Set up conditional branching so stages in a workflow start only when specific conditions are met in Regrello.").

To see conditional branching in action, walk through a complete example that shows how to build a procurement blueprint with different approval paths based on purchase amount. This example demonstrates creating conditions, testing them, and understanding how workflows route through different stages at run time. See [Build a Blueprint with Conditional Branching in Regrello Example](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_conditional_branching_example.htm&release=264.0.0&type=5 "Walk through a supplier onboarding blueprint that routes work down different paths based on contract value. This example shows how to set up conditional branching so high-value suppliers go through a compliance review and executive approval while standard suppliers follow a streamlined path.").

For additional real-world scenarios, review examples that show how to route workflows based on region, skip optional stages when fields are empty, and handle multiple condition groups. See [More Conditional Branching Examples in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_conditional_branching_more_examples.htm&release=264.0.0&type=5 "Use these examples to see how different field types, operators, and values create branches in a blueprint. Each row shows a condition that you can set on a stage and explains what happens when that condition is met.").

To learn more, explore these links.

- **[How Conditional Branching Works in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_conditional_branching.htm&release=264.0.0&type=5)**  
    Learn how conditions on stages control which path a workflow follows and what happens when conditions are or aren't met.
- **[Configure Conditional Branching in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_conditional_branching_configure.htm&release=264.0.0&type=5)**  
    Set up conditional branching so stages in a workflow start only when specific conditions are met in Regrello.
- **[Build a Blueprint with Conditional Branching in Regrello Example](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_conditional_branching_example.htm&release=264.0.0&type=5)**  
    Walk through a supplier onboarding blueprint that routes work down different paths based on contract value. This example shows how to set up conditional branching so high-value suppliers go through a compliance review and executive approval while standard suppliers follow a streamlined path.
- **[More Conditional Branching Examples in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_conditional_branching_more_examples.htm&release=264.0.0&type=5)**  
    Use these examples to see how different field types, operators, and values create branches in a blueprint. Each row shows a condition that you can set on a stage and explains what happens when that condition is met.