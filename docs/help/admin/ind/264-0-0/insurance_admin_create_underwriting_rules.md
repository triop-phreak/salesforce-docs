---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42e0b5ff9b74cb28550af60edc1c11d9572fc8121fcb4647da7f61af13cd4064
title: Create an Underwriting Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_create_underwriting_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_underwriting_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27d5ddeef0a869ed7aa554c3bc05b801985a98f2842f038be061b7fcdc132c5c
description: Create underwriting rules to control quote stage transitions. The quote progresses to the target stage if the root product meets the specified criteria. Define underwriting rules that use Business Rules Engine or Constraint Rules Engine for their evaluation.
products:
  - Insurance
release: "264"
---
# Create an Underwriting Rule

Create underwriting rules to control quote stage transitions. The quote progresses to the target stage if the root product meets the specified criteria. Define underwriting rules that use Business Rules Engine or Constraint Rules Engine for their evaluation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44626e66">Permission set license</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44626e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission set license" class="slds-cell-wrap" style="vertical-align:top;" headers="d44626e66 ">Digital Insurance Product Administration</td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d44626e69 ">Allows users to create underwriting rules.</td>

          </tr>
          <tr class="">
            <td data-label="Permission set license" class="slds-cell-wrap" style="vertical-align:top;" headers="d44626e66 ">Industries Stage Management Addon</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44626e106">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44626e106 ">To access objects and interfaces required to configure underwriting rules</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44626e106 ">Fulfilment Designer</td>

          </tr>
        </tbody>
      </table>

- **[Create an Underwriting Rule with Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_underwriting_rule_business_rules_engine.htm&release=264.0.0&type=5)**  
    Define an underwriting rule with conditions that the Business Rules Engine evaluates. Specify up to five conditions per rule, and configure actions for both true and false evaluations.
- **[Create an Underwriting Rule with Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_underwriting_rule_constraint_rules_engine.htm&release=264.0.0&type=5)**  
    Define an underwriting rule in the root product’s constraint model by using the constraint modeling language (CML). Link the underwriting rule to the CML rule definition by using a rule key.