---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb7f49a72e21487d7b705b2acfac138fe74f851e7895c641f9cc57a305bfb7dc
title: Draft Clauses with Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_draft_clauses_with_contracts_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_draft_clauses_with_contracts_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5097466a16c736f3eeb09004646328fefc29abfd02da2bf9032905684e3173cc
description: Use Contracts AI to draft legal clauses based on input parameters or user prompts. Automate clause drafting to reduce manual research and enhance consistency in language and format.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Draft Clauses with Contracts AI

Use Contracts AI to draft legal clauses based on input parameters or user prompts. Automate clause drafting to reduce manual research and enhance consistency in language and format.

For example, a contract designer can query for a force majeure clause, prompting Contracts AI to generate a clause. The designer can then save the clause as a draft. The designer can also draft alternative force majeure clauses tailored specifically for pandemic-related situations. Add these clauses to the clause library for future use in document templates.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important Generative AI supports drafting clauses only in English.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73667e88">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73667e91">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d73667e88 ">To create and edit document clauses</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d73667e91 ">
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
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d73667e88 ">To add clauses to the clause library</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d73667e91 ">Clause Designer User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select a Document Clause Set.
2. Click **Draft with Contracts AI**.
3. When you open Contracts AI, a disclaimer message for Einstein appears. Click **Got it**.
4. Enter a description for your clause.
    
    Use context-specific clause search terms for accurate results. For example, ask Contracts AI to draft an arbitration clause for a service agreement in the healthcare industry.
    
    ![Describe your clause or click Suggest More for Contracts AI to draft your clause.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractsai_draftclauses_1.png)
5. To let generative AI draft the clause, press **Enter**.
    
    You can draft clauses using the Suggest More feature.

**See Also**

[Configure Clause Category](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_clause_category.htm&release=264.0.0&type=5 "When creating a clause set, to categorize your clauses, select the category for the clause set. In Setup, the system admin defines the clause categories for clauses.")

[Use Suggest More Option to Draft Clauses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_suggest_more_option_to_draft_clauses.htm&release=264.0.0&type=5 "Instead of describing your clause, you can define parameters such as jurisdiction, industry, and other relevant factors to guide Contracts AI to draft accurate clauses.")