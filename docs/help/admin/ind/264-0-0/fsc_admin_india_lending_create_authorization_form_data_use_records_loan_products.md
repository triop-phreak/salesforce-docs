---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d0bbe7ee81d4783e70a4019f4e490f8e2046e2c18fc2f2ca06f17cb2796e18c
title: Create Authorization Form Data Use Records for Loan Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_create_authorization_form_data_use_records_loan_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_authorization_form_data_use_records_loan_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b398e9947e6388f054771f3851b9229a0f8f7cc8511329f43cdf9e6d11375bb6
description: Use the Authorization Form Data Use junction object to associate authorization form records with the data use purpose records.
products:
  - Financial Services
release: "264"
---
# Create Authorization Form Data Use Records for Loan Products

Use the Authorization Form Data Use junction object to associate authorization form records with the data use purpose records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before you begin:

- [Create authorization form records](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_authorization_form_records_loan_products.htm&release=264.0.0&type=5 "Obtain explicit consent from a loan applicant to collect and use their personal data.").
- [Create authorization form text records](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_authorization_form_text_records_loan_products.htm&release=264.0.0&type=5 "Standardize the language used in authorization forms by using authorization form text. Make sure to state disclosures clearly so that applicants can easily understand and agree to the loan terms.").

1. From the App Launcher, find and select **Authorization Form Data Use**.
2. Click **New**, and enter the authorization form data use details.
    1. Enter a name for the authorization form data use record for the home loan product.
        
        For example, Home Loan Authorization Data Use.
    2. Select an authorization form record that you created for the home loan product.
    3. Select a data use purpose record that you created for the home loan product.
    4. Save your changes.
3. Similarly, create an authorization form data use record for each authorization form that you want to associate with the data use purpose.