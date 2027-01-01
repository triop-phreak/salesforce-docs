---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba32fbdb5c7d8a99ff5753bb738af2877cdb45e954c6ed3f6ff79ea6e6ed644b
title: Validate Configuration Rules in Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_validate_a_configuration_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_validate_a_configuration_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c97839f69acaac82d5b77b8629a0cdc47475709992572f6cd90cd4909a6f07a1
description: Rules are complex and can become outdated due to catalog changes. To maintain rule integrity, validate a configuration rule and identify the potential errors caused by catalog changes.
products:
  - Revenue Cloud
release: "264"
---
# Validate Configuration Rules in Business Rules Engine

Rules are complex and can become outdated due to catalog changes. To maintain rule integrity, validate a configuration rule and identify the potential errors caused by catalog changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30625e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30625e81 ">To validate a rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30625e81 ">Manage Configurator with Business Rules Engine</td>

          </tr>
        </tbody>
      </table>

1. From the home page of the Product Catalog Management app, click **Product Configuration Rules**.
2. Open the rule that you want to validate.
3. On the rule details page, click **Validate**.
    
    After the validation is complete, identified errors are visible in the Rule Validation Error window. To fix the errors, click **Edit Rule**.