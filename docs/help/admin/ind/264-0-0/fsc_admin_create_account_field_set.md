---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecd166cd422295157e633502c6769f5cc9e3d49b481193a39e58e145f48317b7
title: Create Account Field Set for Retail Banking (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_account_field_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_account_field_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 538bae46b121a317281ab09bafcff26c9b50e0fbf8e99a445d264725eb938873
description: Create a custom field set to include account information on the personal banker profile’s Financials tab.
products:
  - Financial Services
release: "264"
---
# Create Account Field Set for Retail Banking (Managed Package)

Create a custom field set to include account information on the personal banker profile’s Financials tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions.</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From the object management settings for accounts, go to Field Sets, and then click **New**.
2. Enter Financial Accounts Summary as the **Field Set Label**.
3. Enter FSC\_Banker\_Profile\_Fin\_Acct\_Summary as the **Field Set Name**.
4. Enter Personal Banker profile’s Financials tab in the **Where is this used?** field.
5. Save your changes.
6. Drag these fields from the palette, and then drop them in the **In the Field Set** container: Total Bank Deposits (Name: TotalBankDeposits), Total Outstanding Credit (Name: TotalOutstandingCredit), and Total Number of Financial Accounts (Name: TotalNumberOfFinAccounts).
7. Save your changes.