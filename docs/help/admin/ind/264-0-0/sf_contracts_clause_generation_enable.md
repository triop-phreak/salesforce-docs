---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ef944291e0e984d8145c947cd68efca599aa16e53469dfc547b1cf9111ac497
title: Turn On Clause Generation in Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_clause_generation_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clause_generation_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e29e1a030f293ed711d42e9eb3558aefb4b0438e8447d01ea1ce174f4a62d353
description: Generate clause content by using Contracts AI. The standard prompt template runs automatically during clause generation and defines how content is generated.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Turn On Clause Generation in Contracts AI

Generate clause content by using Contracts AI. The standard prompt template runs automatically during clause generation and defines how content is generated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55123e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55123e74 ">To turn on Clause Generation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55123e74 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p>Contract AI Clause Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template
                Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Contracts AI, and then select **Clause Generation**.
2. Turn on Clause Generation.

- **[Customize Clause Generation in Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clause_gen_ptbuilder_modify.htm&release=264.0.0&type=5)**  
    To tailor the generated clause content, modify the standard prompt template by using Prompt Builder. This step is optional and intended for advanced use cases for using Prompt Builder.

#### See Also

- [Draft Clauses with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_draft_clauses_with_contracts_ai.htm&type=5&language=en_US)