---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5ef47bc476d91432ed7c457c91df09d960df6cb46178aa75c2b994eded41155
title: Create Authorization Form Records for Loan Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_create_authorization_form_records_loan_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_authorization_form_records_loan_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71acb4e174b5e65f19f8724943c87c312889aa6d59cb2040bc34ce4883bb5fd7
description: Obtain explicit consent from a loan applicant to collect and use their personal data.
products:
  - Financial Services
release: "264"
---
# Create Authorization Form Records for Loan Products

Obtain explicit consent from a loan applicant to collect and use their personal data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From the App Launcher, find and select **Authorization Form**.
2. Click **New** and enter the authorization form details.
    1. Enter a name for the authorization form record for the home loan product.
        
        For example, enter Disclose Authorization Form for Home Loan.
    2. In Default Auth Form Text, select the authorization form text record that you created for the home loan product.
        
        See [Create Authorization Form Text Records for Loan Products](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_authorization_form_text_records_loan_products.htm&release=264.0.0&type=5 "Standardize the language used in authorization forms by using authorization form text. Make sure to state disclosures clearly so that applicants can easily understand and agree to the loan terms.")
    3. Save your changes.
3. Similarly, create an authorization form record for the other loan products for which you must obtain the applicant’s consent.
    
    For example, to obtain an applicant’s consent for a personal loan and an auto loan, create authorization form records for these loan products.