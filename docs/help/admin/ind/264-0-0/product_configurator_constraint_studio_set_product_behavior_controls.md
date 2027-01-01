---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58f47be62510e84767626589de0bca4153da7b63b7ca91fc0b98b882bfeb509a
title: Set Product Behavior Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_set_product_behavior_controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_set_product_behavior_controls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1efac9a45fc4869097d796a186236a5f8c766918bfde0c5d4f8bbc6f3b0d5f1b
description: In the Controls panel, specify how the constraint rules engine handles instance splitting. Instance splitting controls whether a product quantity greater than one becomes separate instances or remains one instance.
products:
  - Revenue Cloud
release: "264"
---
# Set Product Behavior Controls

In the Controls panel, specify how the constraint rules engine handles instance splitting. Instance splitting controls whether a product quantity greater than one becomes separate instances or remains one instance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d53222e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53222e78 ">To set up rules and constraints in Constraint Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53222e78 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. In the left column of the Constraints tab, click the Controls icon (![Controls icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_constraint_studio_controls_icon.png)).
2. In the Controls panel, select an option for Instance Splitting.
    - Allow Split: the engine splits instances when the constraint requires it
    - Never Split: the engine never splits instances
    - Always Split: the engine always splits instances