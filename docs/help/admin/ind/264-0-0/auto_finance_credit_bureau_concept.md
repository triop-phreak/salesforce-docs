---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a170f04d3610e5948b47ec14bfabf44ba7bb06ac5dc29fc5fd86baae4845d57c
title: How Credit Bureau Information is Represented in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_credit_bureau_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_credit_bureau_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8467c07d4032b11d801fcc3e1c93547c0c7466705fb7f7db7e0e69aecb9495cc
description: Credit analysts or underwriters, and risk managers at automotive finance companies can view and compare the credit bureau details of a customer for a loan application and optimize the process for automotive loan decisioning in the underwriting process. Understand how credit bureau information is represented in Automotive Cloud.
products:
  - Automotive
release: "264"
---
# How Credit Bureau Information is Represented in Automotive Cloud

Credit analysts or underwriters, and risk managers at automotive finance companies can view and compare the credit bureau details of a customer for a loan application and optimize the process for automotive loan decisioning in the underwriting process. Understand how credit bureau information is represented in Automotive Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Captive finance lenders rely on credit reports and scores from major bureaus such as Experian, Equifax, TransUnion, and CIBIL to make informed lending decisions. These reports provide a comprehensive overview of a borrower’s credit history, including their payment behavior, outstanding debts, and overall financial responsibility. By analyzing this data, lenders can assess the likelihood of loan repayment, with higher credit scores typically leading to more favorable terms such as lower interest rates. Lenders can offer better financing options to borrowers with good credit, cross-check information for identity verification, and detect fraud or past delinquencies, ensuring the accuracy of a borrower's financial information.

Here's how Automotive Cloud integrates the credit bureau data into automated underwriting systems to streamline the loan approval process and ensure that lenders comply with fair lending regulations by conducting proper due diligence.

## Party Credit Profiles

Credit analysts or underwriters can view the demographic details of an applicant as reported by a credit bureau and verify an applicant's identity. They can access this information on the party credit profile record for an applicant.

      
| Name | Credit Bureau Name | Bureau Reported Date Of Birth | Bureau Reported First Name | Bureau Reported Last name | Bureau Reported Identification Type | Bureau Reported Identification number |
| --- | --- | --- | --- | --- | --- | --- |
| 000001 | Equifax | 01/01/1960 | John | Doe | SSN | 666-03-1067 |

After a party credit profile record is created, it can be associated with related credit bureau records for tracking a borrower's financial information.

## Party Credit Profile Financial Accounts

A party credit profile financial account record captures the details of all open and closed accounts of a borrower as reported by a credit bureau. The represented information about financial accounts, such as a credit card, an auto loan, or a mortgage account, can be from multiple lenders and not just the lender assessing an applicant. This helps lenders to efficiently track an applicant's account details such as balance amounts and delinquency counts.

         
| Name | Party Credit Profile | Lender Name | Account Number | Account Balance | Months Reviewed | Status | Payment Frequency | Opening Date | Reporting Date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PCFA-000001 | 000001 | Neo Finance | 6745600145890 | $20,580 | 1 | Active | Monthly | 01/07/2021 | 03/08/2021 |

## Party Credit Profile Alerts

Lenders can monitor changes in the credit activity of an applicant and detect potential risks such as fraud or sudden financial distress. Party credit profile alert records can help identify these sudden changes and payment defaults and facilitate verification processes.

   
| Name | Party Credit Profile | Type | Description |
| --- | --- | --- | --- |
| PCPA-000001 | 000001 | Address Discrepancy | Inquiry address is not associated with this consumer name |

## Party Credit Profile Financial Account Activity

Party credit profile financial account activity records represent information about the payments made by a borrower as reported by a credit bureau. Lenders can get an insight on a borrower's payment behavior on past debts, indicating timely, delayed, or skipped payments.

    
| Name | Party Credit Profile Financial Account | Payment Year | Payment Month | Payment Made On Time |
| --- | --- | --- | --- | --- |
| PCPFA-000001 | PCFA-000001 | 2021 | July | Yes |

## Party Credit Profile Inquiries

Lenders, creditors, or other institutions can make inquiries to access a borrower's credit report. These inquiry requests can impact a borrower's credit score based on the type of inquiry made. Party credit profile inquiry records capture these request details and can influence a lender's opinion of an applicant's risk profile.

   
| Name | Party Credit Profile | Inquiry Date | Inquirer Name |
| --- | --- | --- | --- |
| PCFI-000001 | 000001 | 01/11/2021 | WM Finance |