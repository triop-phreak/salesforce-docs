---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 818d63e1309701b8de958129390b3e63db49cad8bcfa7860df4a3a52c03591da
title: Create Contract Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_contract_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ace271ae6c42f12bb4f255afebe57b06e57c807836d2c41299eef66d5994b711
description: After you review the extracted contract details and clauses, create a Salesforce contract record with the extracted contract details. Contract creation deletes the extraction record from the Contract Extraction Results, and the contract data is mapped to the contract fields in Salesforce.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Contract Record

After you review the extracted contract details and clauses, create a Salesforce contract record with the extracted contract details. Contract creation deletes the extraction record from the Contract Extraction Results, and the contract data is mapped to the contract fields in Salesforce.

Make sure the contract details have been extracted using the Contracts AI.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67855e85">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67855e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d67855e85 ">To extract contract and clause details from PDFs</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d67855e88 ">
              <p>Contracts AI User</p>
              <p>AND</p>
              <p>Prompt Template User</p>
              <p>AND</p>
              <p>NLP Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the extracted contract fields page.
2. Verify that the source file used for contract extraction is uploaded. If it isn't, upload it.
3. Make sure all the required contract fields are populated.
4. Click **New Contract Record**.
5. Click **Create**.
6. To view the document used for extraction, click **View Contract Document**.