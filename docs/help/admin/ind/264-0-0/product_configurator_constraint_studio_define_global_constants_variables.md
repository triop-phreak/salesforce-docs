---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad554660c4d61d1dbf2d49b153e2294e66969ce57a3d1595c2d1d33f2729511c
title: Define Global Constants and Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_define_global_constants_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_global_constants_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66dd2eafc1d5b19e4799f779fe4193fa0ba1dd0a2fa9851f5ee0a29014ea8ac1
description: Define constants and variables that apply across the entire constraint model, and reuse them in rules and constraints for any product or transaction scope.
products:
  - Revenue Cloud
release: "264"
---
# Define Global Constants and Variables

Define constants and variables that apply across the entire constraint model, and reuse them in rules and constraints for any product or transaction scope.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d109538e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109538e81 ">To set up global constants and variables in Constraint Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109538e81 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

Some constants and variables apply across the entire constraint model, not just a single product. A global constant holds a fixed value that you reuse anywhere, such as a color, a maximum size, or a tax rate. A global variable reads a value from a field on the sales transaction rather than holding a value defined in the model, so that your rules can respond to quote or order data.

1. From the Product Catalog Management app's Home page, click **Constraint Model Globals**.
2. On the Constraint Model Globals page, go to the **Configurables** tab.
3. To define a global constant, complete these steps.
    
    A global constant holds a fixed value throughout the model. A constant can be a number, string, or date, defined as either a single value or a domain (a set or range of allowed values).
    
    1. In the Constants section, click ![Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_constraint_studio_add_icon.png).
    2. Enter a name for the constant.
    3. Select a data type for the constant: domain (an allowed set of values) or value (a single literal value).
    4. Select a type.
    5. Enter a value.
    6. Save the constant.
4. To define a global variable, complete these steps.
    
    A global variable reads a value from a field on the sales transaction, so that its value comes from the quote or order when a sales rep configures a product.
    
    1. In the Global Variables section, click ![Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_constraint_studio_add_icon.png).
    2. Enter a name for the variable.
    3. For the kind of variable, select **Sales Transaction Header Variable** or **Sales Transaction Item Variable**.
        
        You map the variable to an existing sales transaction header or item field.
    4. Select the field you want to map to.
    5. Save the variable.