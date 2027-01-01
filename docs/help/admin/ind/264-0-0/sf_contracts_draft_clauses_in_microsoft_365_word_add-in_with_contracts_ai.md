---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09f1906277cff11c0742eb13fba9646bdfd141664c0ee05b6c78425bfd66e452
title: Draft Clauses in Microsoft 365 Word Add-In with Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_draft_clauses_in_microsoft_365_word_add-in_with_contracts_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_draft_clauses_in_microsoft_365_word_add-in_with_contracts_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ede201f7a6c0e9ac9239701d9d596c2bd622c79db0cc3eb7d7e863562ed7dcce
description: Use Contracts AI to draft legal clauses in the Microsoft 365 editor based on input parameters or user queries. Insert drafted clauses into document templates and contract documents, and add reusable clauses to the clause library.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Draft Clauses in Microsoft 365 Word Add-In with Contracts AI

Use Contracts AI to draft legal clauses in the Microsoft 365 editor based on input parameters or user queries. Insert drafted clauses into document templates and contract documents, and add reusable clauses to the clause library.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20367e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20367e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d20367e82 ">To create and edit document clauses</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d20367e85 ">
              <p>Contracts AI Clause Designer</p>
              <p>AND</p>
              <p>Contracts AI User</p>
              <p>AND</p>
              <p>Prompt Template User</p>
              <p>AND</p>
              <p>NLP Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d20367e82 ">To edit in Microsoft 365 editor</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d20367e85 ">Microsoft 365 Word Designer</td>

          </tr>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d20367e82 ">To view clauses from the contract record</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d20367e85 ">
              <p>Clause User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CLM Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the contract record page, open a contract in the Microsoft 365 editor.
2. Click the **Salesforce Contracts Connector for Word** add-in on the **Home** tab.
3. Draft a clause with Contracts AI.
    1. From the **Insert New** dropdown, select **Draft with Contracts AI**.
    2. When you open Contracts AI, a disclaimer message for Einstein appears. Click **Got it**.
    3. You can enter a clause description to draft clauses or use Suggest More to draft clauses using parameters.
4. After you’re satisfied with the drafted clause, click **+** to add the clause as a draft. The selected clause moves to the clause draft state. This action doesn’t add the clauses to the clause library.
5. To add the clause to the Microsoft 365 document, click **Insert Clause**.
    
    ![The Contracts AI label gets associated with the clause.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractsai_mseditor365_1.png)
    
    The label Contracts AI is associated with the clauses drafted using generative AI.

**See Also**

[Draft Clauses with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_draft_clauses_with_contracts_ai.htm&release=264.0.0&type=5 "Use Contracts AI to draft legal clauses based on input parameters or user prompts. Automate clause drafting to reduce manual research and enhance consistency in language and format.")