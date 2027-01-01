---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ab7adf549c4b036302b488f72be857480d26d712f7a49084a14df45f628face
title: Create a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_a_standard_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_standard_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57e82435c3242c8ab5a9e54efbf64035b4f15ef6c6479c8a305f36101d4c4b7d
description: To evaluate pricing rules and return specific pricing data such as list prices, discounts, or volume tiers, configure a standard decision table.
products:
  - Revenue Cloud
release: "264"
---
# Create a Decision Table

To evaluate pricing rules and return specific pricing data such as list prices, discounts, or volume tiers, configure a standard decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54215e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54215e82 ">To create and manage decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54215e82 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
        </tbody>
      </table>

When you configure decision tables for pricing, each combination of input values must resolve to a single, unique row. Salesforce Pricing doesn't support retrieving multiple outputs for the exact same input criteria. Set up your decision table to map each specific input value to only one output entry.

1. 1\. From the App Launcher, search for and select **Lookup Tables**.
2. Select **Decision Table**, and then click **New**
3. Enter a name for your decision table, and then press Tab to autopopulate the API Name.
4. Select **Pricing** as the application usage.
5. Select **Advanced** as the decision table type.
6. Click **Save & Next**.
7. In the Source Object field, select the standard or custom object that contains your pricing data.
8. Define your input conditions:
    - Select the appropriate source object fields and set their operators.
    - Verify that the Condition Type (for example, All conditions are met (AND)) aligns with your required pricing logic.
9. Specify the result details by selecting the source object fields that you want to return as outputs, and define a column name for each.
10. Click **Save & Next**.
11. Review your configuration, and click **Save & Next** again.
12. Click **Finish**.
13. On the decision table record page, click **Activate**.