---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64a4ef3fce6a42282e6c2664b0819a2b9bc9fc8408157ca2cb498a9591d2034e
title: Pre-Loan Origination Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_pre_loan_origination_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_pre_loan_origination_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4774969db0853ff721584ccca5ccd87373d23165a3a62a62fd2019e243be6e7a
description: Before your users can start with the loan origination process, it’s essential to set up specific data that’s required during the loan origination lifecycle. The data includes the loan products offered, data use purposes, authorization form text, product fees, terms, and deviations.
products:
  - Financial Services
release: "264"
---
# Pre-Loan Origination Data

Before your users can start with the loan origination process, it’s essential to set up specific data that’s required during the loan origination lifecycle. The data includes the loan products offered, data use purposes, authorization form text, product fees, terms, and deviations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Set Up Loan Products](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_loan_products.htm&release=264.0.0&type=5)**  
    Create products for the loan types that you offer to your loan applicants. For example, if you offer personal loan and home loan, create a product record for each loan type.
- **[Set Up Deviations for Loan Products](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_deviations_for_loan_products.htm&release=264.0.0&type=5)**  
    Create the deviations applicable for loan products so that your underwriters can review and offer tailored loan products that better match an applicant’s profile.
- **[Set Up Product Fees for Loan Products](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_product_fees_for_loan_products.htm&release=264.0.0&type=5)**  
    Add the various charges associated with loan products that an applicant is required to pay during the application approval and servicing processes. For example, create product fee records to include a range of costs, such as processing fees, origination fees, and underwriting fees. A clearly defined product fees setup ensures that applicants understand the costs associated with their loans.
- **[Set Up Terms and Conditions for Loan Products](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_terms_and_conditions_for_loan_products.htm&release=264.0.0&type=5)**  
    Create term records to outline the conditions and expectations that the applicant must fulfill during the loan tenure. For example, if you don’t want the applicant to repay the entire loan amount within three years, then create a term record with a lock-in period of three years. Similarly, if you want the applicant to pay 50% of the interest within five years, then create a term record with Repayment 50% of interest within five years.
- **[Associate Terms with Loan Products](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_associate_terms_with_loan_products.htm&release=264.0.0&type=5)**  
    Create term related object records to establish a link between a loan product and a term.
- **[Consent and Disclosures for Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_consent_disclosures_digital_lending_india.htm&release=264.0.0&type=5)**  
    Make sure that a loan applicant’s data is transparently collected, processed, and used in compliance with data protection regulations. Define the purpose of data use and obtain explicit consent through authorization forms and authorization form texts.