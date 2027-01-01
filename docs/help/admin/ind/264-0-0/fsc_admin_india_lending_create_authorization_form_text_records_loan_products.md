---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22599344303073b8fa54892d98521d3a8080104e91c3b487f9b219c52c78d001
title: Create Authorization Form Text Records for Loan Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_create_authorization_form_text_records_loan_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_authorization_form_text_records_loan_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fa81766216f9313dfd73d8d197ab69d4fd449ec178b0deb22e49ed672e22387
description: Standardize the language used in authorization forms by using authorization form text. Make sure to state disclosures clearly so that applicants can easily understand and agree to the loan terms.
products:
  - Financial Services
release: "264"
---
# Create Authorization Form Text Records for Loan Products

Standardize the language used in authorization forms by using authorization form text. Make sure to state disclosures clearly so that applicants can easily understand and agree to the loan terms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From the App Launcher, find and select **Authorization Form Text**.
2. Click **New**, and enter the authorization form text details.
    1. Enter a name for the authorization form text record for a home loan product.
        
        For example, Home Loan Auth Text.
    2. Select the authorization form record that you created for the home loan product.
    3. In Detail Authorization Form Text, enter the authorization language that aligns with your business needs for taking the consent for a home loan product.
        
        Here’s a sample authorization form text.
        
        By signing below, I authorize the use of my identity verification data solely for the purpose of processing my home loan application. I understand that this data may include personal information and consent to its use by the authorized parties involved in the loan approval process.
    4. Select a locale.
    5. Select **Is Active**.
    6. Save your changes.
3. Similarly, create authorization form text records for the other loan products that you offer.
    
    For example, if you offer a personal loan, auto loan two wheeler, and auto loan four wheeler, then create a data use purpose record for each loan product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If you are using Aadhaar authentication with OTP and doing a credit pull, it is recommended that you mention your authorization for the same to be done while creating the record for the authorization form text.

Authorization form text stores the language to be shown to the loan applicants when you ask for their consent. After you create the authorization form text records, link them with their respective authorization form records.

#### See Also

- [Manage Authorization Form Text Versions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_versions.htm&type=5&language=en_US)