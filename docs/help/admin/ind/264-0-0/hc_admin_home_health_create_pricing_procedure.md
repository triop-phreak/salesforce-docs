---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e2ed9cab2218442f14e3c647b9a5a9ff1436907da5303028cbc616c107bf8da
title: Set Up a Pricing Procedure for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6f956c2df40ebc7183f0cab0835d43229101910b31de3a8e299be957a7a0076
description: Use Salesforce Pricing and create a pricing procedure to help your care coordinators calculate the final net price of a home healthcare product or service availed by a patient. Pricing procedures are customizable, ordered stacks of pricing elements that call appropriate lookup tables to perform the pricing calculations. Transform all pricing policies established by your business into pricing procedures.
products:
  - Health
release: "264"
---
# Set Up a Pricing Procedure for Home Health

Use Salesforce Pricing and create a pricing procedure to help your care coordinators calculate the final net price of a home healthcare product or service availed by a patient. Pricing procedures are customizable, ordered stacks of pricing elements that call appropriate lookup tables to perform the pricing calculations. Transform all pricing policies established by your business into pricing procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98121e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98121e62 ">To create a pricing procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98121e62 ">
              <p>Salesforce Pricing Design Time User</p>
              <p>or</p>
              <p style="margin-bottom:0;">Manage Home Health</p>
            </td>

          </tr>
        </tbody>
      </table>

Use Salesforce Pricing to easily manage all pricing processes with customizable adjustments and precise formulas. Predefined objects and lookup tables simplify net price calculations. Centralized management ensures transparency and efficiency in discount applications.

Prerequisite: [Create a custom context definition for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_context_definition.htm&release=264.0.0&type=5 "To support efficient data access for the budgeting and quoting capabilities of Home Health, create a context definition based on the predefined SalesTransactionContext context definition.")

1. Create a pricing procedure for Home Health.
    1. From the App Launcher, find and select **Pricing Procedures**.
    2. Click **New**.
    3. Enter a name and an API name.
    4. Select **Pricing** as the usage type.
    5. Associate the pricing procedure with the custom context definition that you created for Home Health.
    6. Retain the other default settings, and save your changes.
2. Set the pricing procedure that you created for Home Health as the default setting for your org.
    
    1. From Setup, in the Quick Find box, enter Revenue Settings, and then select **Revenue Settings**.
    2. In the Set Up Salesforce Pricing section, from Pricing Procedure, select the pricing procedure that you configured earlier.
    
    Your care coordinators can now use the pricing procedure for price calculation of home visit quotes and budgets.

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)
- [_Salesforce Help_: Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&type=5&language=en_US)