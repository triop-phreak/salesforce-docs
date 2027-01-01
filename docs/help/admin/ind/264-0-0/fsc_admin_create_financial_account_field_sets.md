---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce01c6eaa4dbde457f5e27f5df4e60075f6f826edfe5f9b802b9487da58bd416
title: Create Financial Account Field Sets for Retail Banking (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_financial_account_field_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_financial_account_field_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cb816ca4fc88e09791b586d35fd5a8f1c3d92e2350f1a828be8c323cea19b6e
description: Create custom field sets to include financial account information on the Financials tab for client and household profiles.
products:
  - Financial Services
release: "264"
---
# Create Financial Account Field Sets for Retail Banking (Managed Package)

Create custom field sets to include financial account information on the Financials tab for client and household profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions.</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From the object management settings for financial accounts, go to Field Sets, and then click **New**.
2. Enter Auto Loan Account as the **Field Set Label**.
3. Enter FSC\_Client\_AutoLoan as the **Field Set Name**.
4. Enter Client profile’s Financials tab in the **Where is this used?** field.
5. Save your changes.
6. Drag these fields from the palette, and then drop them in the **In the Field Set** container: Financial Account Name (Name: Name), Type (Name: FinancialAccountType), Owner Type (Name: OwnerType), Date Opened (Name: OpenDate), and Balance (Name: Balance).
7. Save your changes.

- Repeat steps 1–7 to create these field sets with the same fields used in step 6:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Field Set Label</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Where is this used?</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Checking Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Client_CheckingAccount</td><td class="slds-cell-wrap" style="vertical-align:top;">Client profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Credit Card Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Client_CreditCard</td><td class="slds-cell-wrap" style="vertical-align:top;">Client profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Savings Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Client_SavingsAccount</td><td class="slds-cell-wrap" style="vertical-align:top;">Client profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Loan Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Client_LoanAccount</td><td class="slds-cell-wrap" style="vertical-align:top;">Client profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Mortgage Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Client_MortgageAccount</td><td class="slds-cell-wrap" style="vertical-align:top;">Client profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">HELOC Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Client_HELOC</td><td class="slds-cell-wrap" style="vertical-align:top;">Client profile’s Financials tab</td></tr></tbody></table>
- Repeat steps 1–7 to create these field sets:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Field Set Label</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Where is this used?</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Auto Loan Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Group_AutoLoan</td><td class="slds-cell-wrap" style="vertical-align:top;">Household profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Checking Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Group_CheckingAccount</td><td class="slds-cell-wrap" style="vertical-align:top;">Household profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Credit Card Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Group_CreditCard</td><td class="slds-cell-wrap" style="vertical-align:top;">Household profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Savings Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Group_SavingsAccount</td><td class="slds-cell-wrap" style="vertical-align:top;">Household profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Loan Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Group_LoanAccount</td><td class="slds-cell-wrap" style="vertical-align:top;">Household profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Mortgage Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Group_MortgageAccount</td><td class="slds-cell-wrap" style="vertical-align:top;">Household profile’s Financials tab</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">HELOC Account</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Group_HELOC</td><td class="slds-cell-wrap" style="vertical-align:top;">Household profile’s Financials tab</td></tr></tbody></table>
    
    With these fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Label</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Name</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Financial Account Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Primary Owner</td><td class="slds-cell-wrap" style="vertical-align:top;">PrimaryOwner</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">FinancialAccountType</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Date Opened</td><td class="slds-cell-wrap" style="vertical-align:top;">OpenDate</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Balance</td><td class="slds-cell-wrap" style="vertical-align:top;">Balance</td></tr></tbody></table>