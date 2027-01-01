---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc75c08e7ec4649a79e29c4a82a50888a3b85e3c7691a04319552dd57dad2b0a
title: Contract Extraction Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_extraction_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_extraction_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abe2a629006d2bd41f467e5fd36f003684b9caf9f7bd049c04dcd87a1445e88e
description: The status of the contract extraction is restricted to five statutes.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Contract Extraction Results

The status of the contract extraction is restricted to five statutes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58769e38"> Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58769e41">Supported Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e38 ">Extraction in Progress</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e41 ">Wait for the status to change to Review Not Started to review the extracted content. You can only delete the extracted file when the extraction is in progress.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e38 ">Review Not Started</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e41 ">
              <p>Initiate the review of the extracted contract fields and clauses. </p>
              <p style="margin-bottom:0;">The status changes to Review in Progress when you click Save on the Extracted Contract Fields tab or make changes to an extracted clause in the Extract Contract Clauses tab.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e38 ">Review in Progress</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e41 ">Continue the review of the extracted contract fields and clauses.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e38 ">Review Completed</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e41 ">Add the extracted clause to the clause library, if necessary.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e38 ">Extraction Failed</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d58769e41 ">Delete the extraction record and reinitiate the PDF extraction.</td>

          </tr>
        </tbody>
      </table>