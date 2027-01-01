---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c198f64cac14fed776b490733e720fab75c0b864926fce8f22e58fff6de4a62d
title: Extend the InsuranceContext Definition for Digital Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_create_insurance_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_create_insurance_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82d531a7b3013d73a43899299d4e87474b97199b9c3396e4c4990033d3e64823
description: Extend the InsuranceContext and customize it with relevant attributes and tags.
products:
  - Insurance
release: "264"
---
# Extend the InsuranceContext Definition for Digital Insurance

Extend the InsuranceContext and customize it with relevant attributes and tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d293107e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293107e74 ">To create context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293107e74 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

1. Identify variables you need for pricing formulas and rules, such as customer and product information, quote line items and quote line item attributes, and other information you use while calculating pricing with decision tables. Include intermediate and final calculation results needed by pricing procedures, such as temporary variables, base premium, and final premium.
2. Extend the InsuranceContext context definition and customize it with relevant attributes and tags. See [Extend a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_extend_context_definitions.htm&language=en_US).
3. Add the context mapping. See [Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&language=en_US&type=5).
4. Activate the context definition. See [Activate a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&language=en_US&type=5).