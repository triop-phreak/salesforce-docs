---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f95435e2689824293ec96e10cef75ad41184a536abbb72bc3fec2bea909ae0e9
title: Underwriter Console in Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_underwriter_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_underwriter_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49a7e36b84d786d3f6d89b7cc7c10fbd5b4efa702a564d73c50120a626cc3cbd
description: Use Underwriter Console to give underwriters easy access to the loan application details so that they can make informed decisions. Underwriters can get a consolidated view of a submitted loan application on the application form product record page. Users view and edit assets, liabilities, and collateral details, assign action items, confirm pricing, verify integration results, such as Know Your Customer and credit checks, and approve or reject an application.
products:
  - Financial Services
release: "264"
---
# Underwriter Console in Digital Origination for Lending

Use Underwriter Console to give underwriters easy access to the loan application details so that they can make informed decisions. Underwriters can get a consolidated view of a submitted loan application on the application form product record page. Users view and edit assets, liabilities, and collateral details, assign action items, confirm pricing, verify integration results, such as Know Your Customer and credit checks, and approve or reject an application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

The Underwriter Console is configured with FlexCards that enable underwriters to review and verify a loan application and supporting documentation, define loan terms, customize an offer, and complete the stages of a loan application.

Here are the FlexCards and components included in the Underwriter Console:

- DigitalLendingApplicantDetailCard: Shows the basic application details related to the applicant.
- DigitalLendingApplicantProfileCard: Shows a summary of the details that the applicant provides during the intake process.
- DigitalLendingOfferDetailCard: Shows the offers that are presented to the applicant. Indicates the offer selected by the applicant. The underwriter can create a proposal or clone a proposal.
- DigitalLendingSellerItemDetails: Shows a summary of the loan product that the applicant is applying for.
- DigitalLendingLoanDocuments: Shows a list of the loan documents uploaded by the applicant.
- Related tab: Shows the miscellaneous records relevant to the application.
- Action Items: Enables an underwriter to assign to an applicant or another underwriter a task, such as review the offer or update documents.

- **[Create and Assign an Underwriter Permission Set for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_underwriter_permissions.htm&release=264.0.0&type=5)**  
    Create a permission set that grants users access to the Digital Lending Underwriter Console features.
- **[View the Loan Application Details in the Underwriter Console](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_underwriter_navigate_console.htm&release=264.0.0&type=5)**  
    The Underwriter Console provides a streamlined view of the loan application details without switching between tools.