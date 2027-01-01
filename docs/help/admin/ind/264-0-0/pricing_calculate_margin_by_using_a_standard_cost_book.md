---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ccbf3c05aaebf1abf6d265841b2e09d49f6391a6672455dfe2a44d422f27b62
title: "Example: Calculate Margin by Using a Standard Cost Book"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_calculate_margin_by_using_a_standard_cost_book.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_margin_by_using_a_standard_cost_book.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c60646aa5044f3b75a11ea3880a9106055fb53ed289d7f515be3467a8adab1f8
description: Salesforce Pricing doesn't bring cost data into the quote line or calculate margin automatically. This example shows one way to surface cost on the quote line item and calculate margin from it, using standard Salesforce Pricing building blocks and custom fields.
products:
  - Revenue Cloud
release: "264"
---
# Example: Calculate Margin by Using a Standard Cost Book

Salesforce Pricing doesn't bring cost data into the quote line or calculate margin automatically. This example shows one way to surface cost on the quote line item and calculate margin from it, using standard Salesforce Pricing building blocks and custom fields.

### Required Editions

This article is an illustrative example, not a packaged feature or a supported configuration path. Object names, field names, tag names, and formulas in this topic are examples only. Your context definition, mapping, pricing recipe, and pricing procedure can be structured differently. Treat every name and value here as a placeholder, and adapt each step to match your Salesforce org. Work with a Salesforce administrator or implementation partner if you aren't familiar with context definitions, decision tables, and pricing procedures.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44462e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44462e80 ">To create and manage cost books:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44462e80 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

In this example, a sales representative opens a quote, adds a product, and views three line-item values that Salesforce Pricing doesn't display by default: product cost, margin percentage, and margin amount. To achieve this outcome:

- Record the product cost in a cost book.
- Add custom fields to hold cost and margin on the quote and quote line item.
- Extend the context definition so the cost book ID and unit cost flow through pricing calculations.
- Build a decision table that looks up the cost for a product from its cost book entry.
- Add that decision table to a pricing recipe and pricing procedure so the engine fetches the cost during calculation.
- Display the new fields on the quote record layout.

## Create a Cost Book and Cost Book Entry

Follow [Define Cost Books](https://help.salesforce.com/s/articleView?id=ind.pricing_define_costs_in_cost_books.htm&type=5&language=en_US) to create a cost book and add a cost book entry for a product.

## Add Custom Fields

The following field names are examples. Use names that fit your org’s naming conventions, and check for existing fields before creating new ones.

1. On the Quote object, create a custom Text field to hold the related cost book ID (for example, \`Example\_Cost\_Book\_Id\_\_c\`).
2. On the Quote Line Item object, create:
    1. A Currency field to hold the unit cost (for example, \`Example\_Unit\_Cost\_\_c\`).
    2. A Formula field for total cost (for example, \`Example\_Total\_Cost\_\_c\` = \`Example\_Unit\_Cost\_\_c \* Quantity\`).
    3. A Formula field for margin percentage (for example, \`Example\_Margin\_Percent\_\_c\` = \`(NetTotalPrice - (Example\_Unit\_Cost\_\_c \* Quantity)) / NetTotalPrice\`).
    4. A Formula field for margin amount (for example, \`Example\_Margin\_Amount\_\_c\` = \`NetTotalPrice - (Example\_Unit\_Cost\_\_c \* Quantity)\`).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note In this example, Salesforce Pricing doesn't calculate margin automatically. It only supplies the cost value. The margin calculation occurs in your custom formula field.

## Extend the Context Definition

1. In the extended sales transaction context definition, add two attributes:
    1. An Input/Output String attribute at the transaction level to carry the cost book ID (for example, \`ExampleCostBookId\`).
    2. An Input/Output Currency attribute at the line-item level to carry the unit cost (for example, \`ExampleUnitCost\`).
2. Add each attribute as a tag.
3. In the context mapping:
    1. Map the cost book ID tag to the custom Quote field (\`Example\_Cost\_Book\_Id\_\_c\`).
    2. Map the unit cost tag to the custom Quote Line Item field (\`Example\_Unit\_Cost\_\_c\`).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Ensure that your mapping matches the object you're pricing. For example, don't map Quote tags onto an Opportunity mapping.

## Build a Decision Table to Look Up Cost

1. Add the decision table to the pricing recipe, mapping its output to a unit price or cost field.
2. In the pricing procedure, add a lookup element that uses this decision table:
    1. Map the cost book ID and product for the current line as inputs.
    2. Map the output result to the \`ExampleUnitCost\` tag created in the context definition.
3. Save and activate the pricing procedure.

## Display Cost and Margin on the Quote

Add the custom Quote Line Item fields (\`Example\_Unit\_Cost\_\_c\`, \`Example\_Total\_Cost\_\_c\`, \`Example\_Margin\_Percent\_\_c\`, and \`Example\_Margin\_Amount\_\_c\`) to the line item layout or the Transaction Line Editor so sales representatives can view them.

## Test the Configuration

Create a quote, add a product that has a cost book entry, and confirm that the cost, margin percentage, and margin amount gets calculated as expected. If a value doesn't populate, verify that the context mapping matches the target object type and that the decision table is active.