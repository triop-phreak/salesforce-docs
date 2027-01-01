---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0fea259e4a2398ae51c0e97953600d278a223ea8995d8d94d5ea55279b5eb1a
title: Disclosure and Consent for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_disclosure_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee2e71ed436e47568fb596f7aff04f596f49b4dad728bd74fa1093f1d53b618d
description: To set up consent and disclosure, create a Business Rules Engine decision matrix to automate the decision-making process that defines the reason for collecting customer consent and disclosure.
products:
  - Financial Services
release: "264"
---
# Disclosure and Consent for Digital Origination for Lending

To set up consent and disclosure, create a Business Rules Engine decision matrix to automate the decision-making process that defines the reason for collecting customer consent and disclosure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Learn more about the key features of [Disclosures and Consent](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent.htm&language=en_US).

To show applicants disclosure and consent from your external system, review [Omnistudio Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&language=en_US) to learn how to configure the components to meet your business needs.

Disclosure is information that a financial institution is required to share with a customer. It describes key product details, terms, or conditions. Consent is the permission a customer grants to a financial institution to perform specific actions on their behalf.

The Authorization Form object represents the form used to disclose information to a customer and ask for their consent and the Data Use Purpose object defines the reason for collecting consent and disclosure information.

To define the reason for collecting applicant consent and disclosure, first create a business rules engine decision matrix with the column headings product ID, applicant type, level, and data use purpose ID. Create a personal loan product and a data use purpose. Then, create an authorization form to customize the text an applicant sees when applying for a loan. Select English as the locale for the authorization form so that the English authorization form text appears when an applicant completes the application from an English locale.

Next, update the authorization form data use section of the data use purpose. Add the authorization form and data use purpose that you created and activate the data use purpose. Finally, add a row to the decision matrix that links the personal loan product, primary applicant, application form product, and data use purpose to the decision matrix. Activate the decision matrix to automate the consent and disclosure process for the personal loan product.

- **[Use Case Example Disclosure and Consent for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent_example.htm&release=264.0.0&type=5)**  
    To understand how disclosure and consent is set up and managed for Digital Lending, review the scenario of a customer applying for a personal loan, and then learn how to set it up.
- **[Create a Decision Matrix for Disclosure and Consent in Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent_create_decision_matrix.htm&release=264.0.0&type=5)**  
    Customize the Authorization Form Text to show to clients on the Disclosure and Consent section of their loan application. A decision matrix matches input values to a table row and returns the row's output values. Create a decision matrix with the input columns for Product Id, ApplicantType, and Level, and an output column for DataUsePurpose.