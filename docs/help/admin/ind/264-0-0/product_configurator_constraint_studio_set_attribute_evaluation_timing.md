---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 632c3a92ed3066872e02bdabc12921c40f4666f1781605efb8e3e17e0ce77b82
title: Set Attribute Evaluation Timing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_set_attribute_evaluation_timing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_set_attribute_evaluation_timing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9df9207f2b039a536749203c6db28474b47783cf7b8bef54f8cee9ccbf9bd8c2
description: Tell Constraint Rules Engine when to evaluate an attribute's domain, and control how the engine treats a product's related components.
products:
  - Revenue Cloud
release: "264"
---
# Set Attribute Evaluation Timing

Tell Constraint Rules Engine when to evaluate an attribute's domain, and control how the engine treats a product's related components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d200767e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200767e78 ">To set up rules and constraints in Constraint Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200767e78 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

You define product attributes in PCM.

1. In the left column of the Constraints tab, click the Attributes icon (![Attributes icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_constraint_studio_attributes_icon.png)).
    
    The Attributes panel lists the attributes that are defined for the product in PCM.
2. Select an attribute.
3. Select an option for Evaluation Timing to specify when the attribute is evaluated: before configuration, during configuration, after configuration, or never.
    
    The default setting is None.