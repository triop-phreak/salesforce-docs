---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 056733f6a4274e5ff338bf8bbbde17512f3d3a2b29c0b2775b600cbf5cf6e10a
title: Customize Clause Generation in Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_clause_gen_ptbuilder_modify.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clause_gen_ptbuilder_modify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17ce9ebe08693db4df88391ef24e2e064498dbf760ddb08ad03bb5ddc3a13cce
description: To tailor the generated clause content, modify the standard prompt template by using Prompt Builder. This step is optional and intended for advanced use cases for using Prompt Builder.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Customize Clause Generation in Contracts AI

To tailor the generated clause content, modify the standard prompt template by using Prompt Builder. This step is optional and intended for advanced use cases for using Prompt Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19525e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19525e74 ">To modify the prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19525e74 ">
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

Before you begin:

- Make sure that Clause Generation org pref is turned on.
- Make sure that Prompt Builder and Einstein licenses are enabled in your org.
- Configure an extraction template and validate the results at least one time.

1. From Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
2. Open the Document Clause Generation prompt template.
3. Save the template as a new version.
4. Add instructions to the template, such as contextual guidance to generate clauses as per your requirements.
5. Use the model selector to change the LLM model.
6. To review your changes, such as clause name and content, click **Preview**.
7. (Optional) To refine the results, enter prompt instructions for clause generation in the User Query field, and then click **Preview**.
8. If needed, change the LLM model and then click **Preview** to view the updated results.
9. After you’re satisfied with the results, save the prompt template and then activate it.