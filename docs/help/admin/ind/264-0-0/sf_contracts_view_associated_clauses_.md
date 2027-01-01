---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37093c897f16f8c96f9594d3b61df4a642e5b31a0b96cf34d32c784b15a666ff
title: View Associated Clauses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_view_associated_clauses_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_associated_clauses_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1a8825376e06bd85a44154f09c01ffff78371f15bd2dcf5f9c328176d9688c3
description: After you check in a document created in the Microsoft 365 editor, you can access the associated clauses. View all clauses associated with the contract version from the Associated Clauses section. The Associated Clauses window includes the clause source (Marked Clause, Contracts AI, and Clause Library), the review status for each clause, and so on.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# View Associated Clauses

After you check in a document created in the Microsoft 365 editor, you can access the associated clauses. View all clauses associated with the contract version from the Associated Clauses section. The Associated Clauses window includes the clause source (Marked Clause, Contracts AI, and Clause Library), the review status for each clause, and so on.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43704e38">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43704e41">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d43704e38 ">To create and edit document clauses</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d43704e41 ">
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
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d43704e38 ">To edit in Microsoft 365 editor</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d43704e41 ">Microsoft 365 Word Designer</td>

          </tr>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d43704e38 ">To view clauses from the contract record</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d43704e41 ">
              <p>Clause User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CLM Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. From the contract record page, click **View Contract Document**.
2. In the Associated Clauses, click **View Clauses**.
    
    ![The button to access the list of associated clauses.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractsai_extractclauses_10.png)
    
    A window opens with the list of associated clauses.