---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef77de212b506f8c6258c34ac57bd88b59e2a7fc12b1839a25f751a564bde142
title: Product Attributes for Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c97355d42f42a705f6819f5e49415773109a303305a7a25beb23d02b70dc5143
description: Product attributes control how the Business Deposit Account Intake Omniscript behaves for each product. They determine the available funding methods, validate initial deposit requirements, and store proposal details. Configure these attributes in the Product Catalog to ensure the Omniscript launches, validates inputs, and generates offers correctly.
products:
  - Financial Services
release: "264"
---
# Product Attributes for Business Deposit Account Intake

Product attributes control how the Business Deposit Account Intake Omniscript behaves for each product. They determine the available funding methods, validate initial deposit requirements, and store proposal details. Configure these attributes in the Product Catalog to ensure the Omniscript launches, validates inputs, and generates offers correctly.

The Business Deposit Account Intake flow requires these product attributes. Add these attributes to your business deposit account product in the Product Catalog before deploying the Omniscript.

   
| API Name | Description | Used For | Example Values |
| --- | --- | --- | --- |
| InitialFundingMethod | Specifies the method by which the customer funds the deposit account at opening. | Displays available funding method options in the Initial Funding Details step. | ACH, Debit Card, Cash Deposit, Wire Transfer |
| MinimumBalanceAmount | The minimum balance required to maintain the deposit account as per product terms. | Validates the applicant's initial deposit amount against the product minimum. | Set a numeric default value, for example, 130000 |
| InitialDepositAmount | The amount the customer initially deposits when opening the account. | Stored as an Application Form Product Proposal attribute against the selected proposal. | — |
| OmniscriptName | The name of the Business Deposit Account Omniscript to launch for the intake flow. | Used to go to the Business Deposit Account intake Omniscript. | B2BDepositAcc\_ApplicantIntake\_MultiLanguage |
| InitialDepositDate | The date on which the customer makes the initial deposit into the account. | Stored as an Application Form Product Proposal attribute against the selected proposal. | — |
| ExpectedMonthlyTransactionVolume | The customer's estimated total count of financial movements (deposits, withdrawals, and transfers) they anticipate conducting within a single calendar month. | Stored as an Application Form Product attribute. | "0–20", "21–50", "51–100", "100+" |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Set OmniscriptName to B2BDepositAcc\_ApplicantIntake\_MultiLanguage (the consumer flow uses `DepositAcct_ApplicantIntake_MultiLanguage`). The business flow adds the ExpectedMonthlyTransactionVolume attribute.