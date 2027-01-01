---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8137ba8933c4b8fd24d8011cd62c7726e0febf0a62dea1b0d480bb6d1027a79a
title: Configure Document Upload for Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_document_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_document_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0ff1f91e1635d2e0f2ba721900a037a508e7b33a3ceb5e2c5ad43171479a02c
description: Configure Document Types and decision matrices so the intake OmniScript presents the correct document checklist for both the business firm and each related party, based on the selected business deposit account product. This checklist ensures applicants upload the required business and identity documents to verify eligibility.
products:
  - Financial Services
release: "264"
---
# Configure Document Upload for Business Deposit Account Intake

Configure Document Types and decision matrices so the intake OmniScript presents the correct document checklist for both the business firm and each related party, based on the selected business deposit account product. This checklist ensures applicants upload the required business and identity documents to verify eligibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Lightning Experience</strong></p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The business flow uses two document decision matrices—one for business-firm documents and one for related-party documents—whereas the consumer flow uses a single LendingDocumentTypes matrix.

- **[Create Document Types for Business Deposit Account Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_doc_type.htm&release=264.0.0&type=5)**  
    Create Document Types to define the business and identity documents that applicants must upload during the account opening process. Defining these types makes sure that the document labels referenced in your decision matrices exactly match the records, preventing upload errors.
- **[Create the Business Firm Documents Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_decision_matrix_firm_docs.htm&release=264.0.0&type=5)**  
    Create the DepositBusinessFirmDocumentTypes decision matrix to automatically determine which firm-level documents the business must upload based on the selected product.
- **[Create the Related Parties Documents Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_decision_matrix_party_docs.htm&release=264.0.0&type=5)**  
    Create the DepositRelatedPartiesDocumentTypes decision matrix to automatically determine which documents each related party must upload based on the selected product and party type.