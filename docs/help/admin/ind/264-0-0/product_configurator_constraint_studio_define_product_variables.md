---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d14ed8a8052a053ba3bf154ce798ca03fd52fa9d76824ba28625fd5e0c63c363
title: Define Variables for a Simple or Bundled Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_define_product_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_product_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e68264de99d65924a157c886a5688a5c24aaf567926604cec854a4151ea9e1d
description: Create variables to calculate or reuse values in your rules, in addition to the attributes already defined in PCM.
products:
  - Revenue Cloud
release: "264"
---
# Define Variables for a Simple or Bundled Product

Create variables to calculate or reuse values in your rules, in addition to the attributes already defined in PCM.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d141472e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141472e81 ">To set up rules and constraints in Constraint Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d141472e81 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

Variables you define on a constraint or rule are in addition to the attributes defined in PCM. For example, to enforce a rule on total memory across multiple instances, define a `TotalMemory` variable and use it in your constraint.

1. In the left column of the Constraints tab, click the Variables icon (![Variables icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_constraint_studio_variables_icon.png)).
2. Enter a variable name. Use only letters, numbers, and underscores.
3. Select an option for Evaluation Timing to specify when the variable is evaluated: before configuration, during configuration, after configuration, or never.
4. Select the data type.
5. Select the variable type, and then enter the required information for the selected type.
    
    - Domain: an allowed set of values
    - Value: a single literal value
    - Expression: a calculated value
    
    Optionally, enter a default value.
6. Add the variable.

The variable is available to select when you define constraints and rules.