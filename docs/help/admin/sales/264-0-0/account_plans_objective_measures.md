---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c491722e16e200f77417e791d44c82e4010180f3bd11f052b174f5f29de083e
title: Sales Account Plan Objectives, Measures, and Calculation Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_plans_objective_measures.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_plans_objective_measures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aadc3db877f6ef737131c430b04a013c3159367dfb60f9d2646dc7feab83f07
description: Add specific, actionable, and measurable goals to your team’s long-term growth strategy with sales account plans. When adding an objective to a sales account plan, you can specify how to measure the objective, select a calculation definition, and select related records. The objective measure, calculation definition, and related records selections determine how the objective tracks activity and how the objective’s current value updates.
products:
  - Sales Cloud
release: "264"
---
# Sales Account Plan Objectives, Measures, and Calculation Definitions

Add specific, actionable, and measurable goals to your team’s long-term growth strategy with sales account plans. When adding an objective to a sales account plan, you can specify how to measure the objective, select a calculation definition, and select related records. The objective measure, calculation definition, and related records selections determine how the objective tracks activity and how the objective’s current value updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales Edition</strong> Editions with Sales</td></tr></tbody></table>

## Qualitative Objectives

A qualitative objective has no specific, measurable goal. Instead, you measure success subjectively. These goals don’t use measures or calculation definitions and they don’t show a current value. Related records are optional and can add context to the objective.

   
| Example Objective | Measure? | Calculation Definition? | Related records? |
| --- | --- | --- | --- |
| Launch a customer support program. | No | No | No |
| Get buy-in from the executive team. | No | No | Contacts that represent the executive team |

## Quantitative Objectives

A quantitative objective has a specific, measurable goal. You measure success objectively, by specifying a target value to achieve.

These goals use measures, but calculation definitions and related records are optional.

- If you don’t select a calculation definition, related records are optional. Related records can add context to the objective, but aren’t used for calculating the objective’s current value. Instead, users update the current value manually.
- If you select a calculation definition, related records are required. Activity on those records that satisfies the criteria of the calculation definition counts toward calculating the objective’s current value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55041e169">Example Objective</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55041e172">Measure?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55041e175">Calculation Definition?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55041e178">Related Records?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Example Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e169 ">Improve overall customer satisfaction by achieving a higher Net Promoter
              Score.</td>

            <td data-label="Measure?" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e172 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The target value is a number that represents the score to
                achieve.</p>
            </td>

            <td data-label="Calculation Definition?" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e175 ">No</td>

            <td data-label="Related Records?" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e178 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Example Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e169 ">Increase EMEA sales by 20%.</td>

            <td data-label="Measure?" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e172 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The target value is the percent amount to achieve.</p>
            </td>

            <td data-label="Calculation Definition?" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e175 ">No</td>

            <td data-label="Related Records?" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e178 ">Opportunities for the target region</td>

          </tr>
          <tr class="">
            <td data-label="Example Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e169 ">Achieve $100 million in revenue.</td>

            <td data-label="Measure?" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e172 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The target value is the currency amount to achieve.</p>
            </td>

            <td data-label="Calculation Definition?" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e175 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Calculate the sum of opportunity amounts if the Stage is Closed
                Won.</p>
            </td>

            <td data-label="Related Records?" class="slds-cell-wrap" style="vertical-align:top;" headers="d55041e178 ">Opportunities that count toward the revenue target</td>

          </tr>
        </tbody>
      </table>

## When Admins Create Calculation Definitions

Salesforce admins create calculation definitions on the Sales Account Plans page in Setup. Keep these considerations in mind when creating calculation definitions.

- Two calculation definitions are available and activated by default, or you can create your own.
- The description that you enter for a calculation definition is visible to users when they add an objective to a sales account plan and select the calculation definition.
- You can track activity on campaigns, cases, contacts, and opportunities.
- Calculation definitions remain in Draft status after you create them. They aren’t available for users to select until you select **Activate** from the actions dropdown menu.
- You can edit only inactive calculation definitions that are in Draft status.

## When Users Select Calculation Definitions and Related Records

Sales team members can select a calculation definition when adding an objective to a sales account plan. Keep these considerations in mind when working with calculation definitions and related records with objectives.

- A calculation definition tracks activity on only one type of object. You can select records of other supported object types to track on the objective. But, only records that match the calculation definition’s criteria count toward the objective’s current value. Records of other object types add context but don’t count toward the current value.
- Filter conditions calculate the objective’s current value. When you create an objective, the records list shows all related records regardless of whether they meet filter conditions.
- Cases, contacts, and opportunities support record search. Campaigns don’t support search, but you can select from campaigns that are available to the account.
- The objective’s current value updates as sales team members complete activity that satisfies the calculation definition criteria. The current value updates daily based on activity on the selected records. The current value updates immediately when users select a different calculation definition or different records.
- Objectives created from an Account Plan record page use the default record type.
- An objective can include records from any account that you search for and add.
- Each objective supports up to 50 related records.

## Custom Fields in Measures and Calculation Definitions

If an admin modifies the Account Plan Objective Measure object by adding a custom field, these considerations apply.

- The Create Objective or Edit Objective windows don’t show the custom field.
- The Objectives panel on the sales account plan details page doesn’t show the custom field.

If an active calculation definition references a custom field and the field’s data type changes, the objective’s current value stops updating. Also, the list of available definitions in Setup no longer shows the calculation definition, but its record remains accessible by API.