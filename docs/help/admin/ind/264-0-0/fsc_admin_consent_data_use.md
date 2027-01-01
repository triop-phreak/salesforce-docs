---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07ae4f6f5cb08534a123eb242a9760f56cf595b2e50c26e870c2ae86b6f9c13b
title: Add Data Use Purposes for Consent and Disclosures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_consent_data_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_data_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0116b90f94938a8aa97f977cf42bd452cf46cc9b16cfb1d7112bc36b58157de
description: Define the business and legal reasons why authorizations and consent are required.
products:
  - Financial Services
release: "264"
---
# Add Data Use Purposes for Consent and Disclosures

Define the business and legal reasons why authorizations and consent are required.

Before creating authorization forms and generating authorization requests, define the purposes for collecting the information. Data use purposes can optionally link to data use legal basis records, which identify specific legal regulations.

To create a data use purpose record that links to a data use legal basis:

1. Create a Data Use Legal Basis record.
    1. From the Apps menu, enter data in the search field, then select **Data Use Legal Basis**.
    2. On the Data Use Legal Basis list page, click **New**.
        
        ![The New Authorization Form page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/consent/fsc_consent_data_use_legal.png)
    3. On the New Data Use Legal Basis page, enter a descriptive **Name**.
    4. (Optional) In the **Source** field, enter a value that helps identify the regulation.
    5. (Optional) Enter a description to provide more details.
    6. Save your work.
2. Create a Data Use Purpose record.
    1. From the Apps menu, enter data in the search field, then select **Data Use Purposes**.
    2. On the Data Use Purposes list page, click **New**.
        
        ![The New Authorization Form Text page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/consent/fsc_consent_data_use_purpose.png)
    3. On the Data Use Purposes page, enter a descriptive **Name**.
    4. (Optional) Enter a description to provide more details.
    5. From the **Legal Basis** dropdown, select the Data Use Legal Basis record created in Step 1.
    6. (Optional) If you’re ready to create authorization forms for this data use purpose, click **Is Active**. An authorization form can only be created for an active data use purpose.
    7. Skip the **Is Read Only** checkbox. It updates automatically when this record is activated.
    8. Save your work.