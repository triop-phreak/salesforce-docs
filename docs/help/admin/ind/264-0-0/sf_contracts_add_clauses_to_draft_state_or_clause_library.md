---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68a64ba876bf5da9022b0c2f49ce78717cee8b4c557c1a5d2f24ffd151f75d48
title: Add Clauses to Draft State or Clause Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_add_clauses_to_draft_state_or_clause_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_clauses_to_draft_state_or_clause_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e0b8ce5637c84f1e1260a6c9256db5afc6f500ee81d4eeff53da53c31f0de9d
description: After you are satisfied with the clause drafted by Contracts AI, you can move the clause to the draft state and save the clause to the clause library.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Add Clauses to Draft State or Clause Library

After you are satisfied with the clause drafted by Contracts AI, you can move the clause to the draft state and save the clause to the clause library.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69729e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69729e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d69729e82 ">To create and edit document clauses</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69729e85 ">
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
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d69729e82 ">To add clauses to the clause library</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69729e85 ">Clause Designer User</td>

          </tr>
        </tbody>
      </table>

1. Click **+** to add the clause as a draft.
    
    ![The drafted clause moves to the clause draft state when you click the plus sign.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractsai_draftclauses_3.png)
    
    The selected clause moves to the clause draft state. This action doesn't add the clause to the clause library.
2. Review the draft clause.
    
    ![Review the clause that you moved to the draft state and then edit, delete, or add the clause to the library.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractsai_draftclauses_4.png)
    
    Use generative AI to draft multiple clauses and move them to the draft state. By doing so, you can integrate multiple draft variations of a clause into one clause set, simplifying the process of creating a comprehensive range of clause variations. With one click, you can then populate the entire clause set with these diverse variations in your clause library.
3. After adding several clauses into the clause draft state, saving the draft requires designating one clause as the main clause, with the remaining clauses automatically categorized as alternate clauses.
4. You can perform any of these actions.
    1. Edit the clause.
    2. Delete the clause.
    3. Add the clause to the clause library.
5. To add the clause directly to the library, click **Save to Clause Library**.
6. Click **Save**.
    
    To view the recently added clause, find and select the **Document Clauses** from the App Launcher.

**See Also**

[Edit a Draft Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_edit_a_draft_clause.htm&release=264.0.0&type=5 "Clause designers can edit the draft clause and then add the clause directly to the clause library. You can also delete the draft clause if they don’t want to add the clause to the clause library.")