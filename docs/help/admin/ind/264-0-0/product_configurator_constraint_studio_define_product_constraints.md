---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 096ff4e1456b8df44e89aac9cec72fac6aff0bd7de2d905bdcc4a306f4ed281d
title: Define Constraints for a Simple or Bundled Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_define_product_constraints.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_product_constraints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44aaf5a31573d5cfa4044be21e371d9ab069b23e687639a7026e4d5781d60944
description: On the Constraints tab, define the rules and constraints that control how sales reps configure a simple or bundled product, along with the variables, attribute properties, and controls that support them.
products:
  - Revenue Cloud
release: "264"
---
# Define Constraints for a Simple or Bundled Product

On the Constraints tab, define the rules and constraints that control how sales reps configure a simple or bundled product, along with the variables, attribute properties, and controls that support them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d209770e79">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209770e79 ">To set up rules and constraints in Constraint Studio:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209770e79 ">Product Configuration Constraints Designer permission set</td>

        </tr>
      </tbody>
    </table>

- **[Set Up a Constraint or Rule for a Simple or Bundled Product](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_set_up_product_constraint.htm&release=264.0.0&type=5)**  
    Add a constraint or rule on the Constraints tab to control how sales reps configure a simple or bundled product.
- **[Define Variables for a Simple or Bundled Product](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_product_variables.htm&release=264.0.0&type=5)**  
    Create variables to calculate or reuse values in your rules, in addition to the attributes already defined in PCM.
- **[Set Attribute Evaluation Timing](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_set_attribute_evaluation_timing.htm&release=264.0.0&type=5)**  
    Tell Constraint Rules Engine when to evaluate an attribute's domain, and control how the engine treats a product's related components.
- **[Set Product Behavior Controls](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_set_product_behavior_controls.htm&release=264.0.0&type=5)**  
    In the Controls panel, specify how the constraint rules engine handles instance splitting. Instance splitting controls whether a product quantity greater than one becomes separate instances or remains one instance.