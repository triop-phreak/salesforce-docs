---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49c292d26c078a228402fd7979a30b77e7e7ad0470723ef98373bfe8ca76c5f4
title: Sync Local Data to Identify Customers Likely to Add More Assets with Revenue Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_wealth_management_customer_asset_addition_predictions_sync_local_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_wealth_management_customer_asset_addition_predictions_sync_local_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45054fe4473a7321caf800cbb4d1ba711183e2617356d2eff1462f0386c79b4f
description: The machine learning model requires features from some Salesforce objects in Financial Services Cloud.
products:
  - Financial Services
release: "264"
---
# Sync Local Data to Identify Customers Likely to Add More Assets with Revenue Intelligence

The machine learning model requires features from some Salesforce objects in Financial Services Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with the Revenue Intelligence for Financial Services license</td></tr></tbody></table>

Add these objects to the data sync:

- Account
- Case
- Contact
- Financial Account
- Financial Account Transaction
- Task

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Syncing the Financial Account Transaction and Task objects is optional.

Make sure that you sync these fields:

 
| Object | Field |
| --- | --- |
| Account | Account Type |
| Account | Account Rating |
| Account | Account Record Type |
| Account | AUM |
| Account | Billing Zip/Postal Code |
| Account | Category |
| Account | Created Date |
| Account | Customer Segment |
| Account | ID |
| Account | Investment Experience |
| Account | Investment Objectives |
| Account | Last Interaction |
| Account | Last Review |
| Account | Lifetime Value |
| Account | Marketing Segment |
| Account | Name |
| Account | Primary Contact |
| Account | Record Type ID |
| Account | Relationship Length |
| Account | Relationship Start Date |
| Account | Review Frequency |
| Account | Risk Tolerance |
| Account | Status |
| Account | Time Horizon |
| Account | Total AUM Primary Owner |
| Account | Wallet Share |
| Branch Unit | Branch Unit ID |
| Branch Unit | Name |
| Branch Unit Customer | Account ID |
| Branch Unit Customer | Branch Unit ID |
| Branch Unit Customer | Branch Unit Customer ID |
| Case | Account ID |
| Case | Age |
| Case | Closed Date |
| Case | Created Date |
| Case | Escalated |
| Contact | ID |
| Contact | Annual Income |
| Contact | Age |
| Contact | Contact ID |
| Contact | First Name |
| Contact | Full Name |
| Contact | Gender |
| Contact | Last Name |
| Contact | Marital Status |
| Contact | Person Account |
| Financial Account | Asset Rebalance |
| Financial Account | Available Credit |
| Financial Account | Average Balance |
| Financial Account | Balance Last Statement |
| Financial Account | Balance |
| Financial Account | Created Date |
| Financial Account | Date Closed |
| Financial Account | Date Opened |
| Financial Account | Cash Limit |
| Financial Account | Charges And Fees |
| Financial Account | Daily Withdrawal Limit |
| Financial Account | Financial Account Name |
| Financial Account | FinServ\_\_RecordTypeName\_\_c |
| Financial Account | Incoming Volume |
| Financial Account | Insured Amount |
| Financial Account | Interest Rate |
| Financial Account | Joint Owner |
| Financial Account | Last Transaction Date |
| Financial Account | Loan Amount |
| Financial Account | Minimum Balance |
| Financial Account | Minimum Payment |
| Financial Account | Number of Holdings |
| Financial Account | Overdraft Allowed |
| Financial Account | Pending Deposits |
| Financial Account | Person Account |
| Financial Account | Premium |
| Financial Account | Primary Owner |
| Financial Account | Principal Balance |
| Financial Account | Product Name |
| Financial Account | Rebalance Frequency |
| Financial Account | Record ID |
| Financial Account | Record Type |
| Financial Account | Record Type ID |
| Financial Account | Status |
| Financial Account | Total Credit Limit |
| Financial Account | Type |
| Financial Account | Outgoing Volume |
| Financial Account | Performance QTD |
| Financial Account | Performance 1Yr |
| Financial Account | Performance MTD |
| Financial Account | Performance YTD |
| Financial Account | Performance 3Yr |
| FinServ\_\_ChargesAndFees\_\_c | Record ID |
| FinServ\_\_ChargesAndFees\_\_c | Annual Account Charge |
| FinServ\_\_ChargesAndFees\_\_c | Annual Membership Fee |
| FinServ\_\_ChargesAndFees\_\_c | ATM Fee |
| FinServ\_\_ChargesAndFees\_\_c | Cash Advance Fee |
| FinServ\_\_ChargesAndFees\_\_c | Charges And Fees Name |
| FinServ\_\_ChargesAndFees\_\_c | Foreign Transaction Fee |
| FinServ\_\_ChargesAndFees\_\_c | ID |
| FinServ\_\_ChargesAndFees\_\_c | Insufficient Funds Fee |
| FinServ\_\_ChargesAndFees\_\_c | Late Payment Fee |
| FinServ\_\_ChargesAndFees\_\_c | Monthly Service Fee |
| FinServ\_\_ChargesAndFees\_\_c | Overdraft Fees |
| FinServ\_\_ChargesAndFees\_\_c | Owner ID |
| FinServ\_\_ChargesAndFees\_\_c | Record ID |
| FinServ\_\_ChargesAndFees\_\_c | Statement Fee |
| Product | Active |
| Product | Product Family |
| Product | Product ID |
| Product | Product Name |
| Record Type | Active |
| Record Type | Description |
| Record Type | ID |
| Record Type | Name |
| Record Type | Namespace Prefix |
| Record Type | SObject Type Name |
| Task | Account ID |
| Task | Activity Date |
| Task | Closed |
| Task | Created Date |
| Task | High Priority |
| Task | ID |

#### See Also

- [Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&type=5&language=en_US)