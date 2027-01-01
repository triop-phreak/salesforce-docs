---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d3780952404205fd9c0f129b09f8edcc9e93e320e418c626c1f0334e0ea72cd
title: Submit a Clause for Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/submit_a_clause_for_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.submit_a_clause_for_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9dc51720665f658e53325451dc47320220beeddc9b7e9b84e79890aecd6560b
description: Mark content within a contract as a clause and submit it for review from the Microsoft 365 editor, the contract record page, or the extraction results page. After approval, the clause is added to the clause library for reuse.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Submit a Clause for Review

Mark content within a contract as a clause and submit it for review from the Microsoft 365 editor, the contract record page, or the extraction results page. After approval, the clause is added to the clause library for reuse.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33197e28">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33197e30">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d33197e28 ">To submit a clause for review:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d33197e30 ">
              <p style="margin-bottom:0;">Clause User permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. To submit a clause for review, do one of these:
    - Open the Microsoft 365 editor and select a marked clause in the add-in panel.
    - Open the Associated Clauses window from the contract record page.
    - On the Extracted Contract Clauses tab, select **Edit** from the dropdown menu next to the clause.
2. Select **Submit Clause Review** from the dropdown menu next to the clause that you want to add to the clause library.
    
    You can't resubmit an extracted contract clause for review because the Submit Clause Review button is disabled for the extracted contract clause.
3. Search for and select the clause set and clause name from the clause library.
4. Click **Submit**.

**See Also**

[Mark as Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_mark_as_clause.htm&release=264.0.0&type=5 "Contract authors can mark any modified clause or content within a contract document as a clause.")

[View Associated Clauses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_associated_clauses_.htm&release=264.0.0&type=5 "After you check in a document created in the Microsoft 365 editor, you can access the associated clauses. View all clauses associated with the contract version from the Associated Clauses section. The Associated Clauses window includes the clause source (Marked Clause, Contracts AI, and Clause Library), the review status for each clause, and so on.")

[Extract Contract Details and Clauses with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf-contracts_extract_contract_details_and_clauses_with_contracts_ai.htm&release=264.0.0&type=5 "Use Contracts AI to identify and extract contract details and clauses from a PDF. You can initiate multiple extractions simultaneously. The in-app notification shows the success or failure of the contract extraction and when an extracted clause is added to the clause library.")