---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f18be6361b7f23e42122491770494761abb72acbaf4d1931cbc0e2afc011356c
title: Document Upload Configuration for Retail Deposit Account Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_document_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_document_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5d2eb08f1d81b047371ff1db5122fb5b132b777e606f2d552c574593273a326
description: Configure Document Category Document Types and a decision matrix so the intake Omniscript presents the correct document checklist to each applicant type based on the selected deposit account product. This checklist ensures applicants upload the required identity and supporting documents to verify their eligibility.
products:
  - Financial Services
release: "264"
---
# Document Upload Configuration for Retail Deposit Account Origination

Configure Document Category Document Types and a decision matrix so the intake Omniscript presents the correct document checklist to each applicant type based on the selected deposit account product. This checklist ensures applicants upload the required identity and supporting documents to verify their eligibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Create a Document Category Document Type for Retail Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_doc_category_type.htm&release=264.0.0&type=5)**  
    Create Document Category Document Types to define the identity and supporting documents that applicants must upload during the deposit account opening process. Defining these types makes sure that the document labels referenced in your decision matrix exactly match the records in your org, preventing upload errors.
- **[Create a Decision Matrix to Configure Document Upload for Retail Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_decision_matrix_doc_upload.htm&release=264.0.0&type=5)**  
    Create the LendingDocumentTypes decision matrix to automatically determine which supporting documents a primary applicant or co-applicant must upload based on the selected deposit account product. This matrix eliminates manual document checklist management and ensures consistent compliance across all applications.