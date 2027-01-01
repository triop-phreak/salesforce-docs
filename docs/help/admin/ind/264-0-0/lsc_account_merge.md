---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35196cc49ab5003adfdaa3abfef37dfecf1a2f92dc19fb62b60966c697abb33d
title: Account Merge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a86c2a80a30050c11df51dae53661acf05955d15c47140b75483f5d8b975581
description: Merge duplicate accounts to create a single, accurate view of customer data. This brings consistency, and improves business decisions and customer satisfaction.
products:
  - Life Sciences
release: "264"
---
# Account Merge

Merge duplicate accounts to create a single, accurate view of customer data. This brings consistency, and improves business decisions and customer satisfaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

When you merge accounts, the account records are consolidated into one unified record. The account that remains is the Consolidated Account (also called the winner account), and the account that's removed is the Merged Account (also called the loser account).

During the merge process, the related records on both accounts are evaluated and all associated child records, transactions, and other account references are realigned from the Merged Account to the Consolidated Account. The related records include records on these objects: HealthcareProvider, HealthcareProviderNpi, HealthcareProviderSpecialty, BusinessLicense, ProviderAcctTerritoryInfo, ContactPointEmail, ContactPointSocial, ContactPointPhone, ContactPointAddress, PrvdAccountTerritorySummary, CommSubConsentCmplSnpsht, ProviderAffiliation, ProviderAcctProductInfo, and CommSubscriptionConsent.

Each evaluated record has a unique key combination. If a record on the Merged Account matches a record on the Consolidated Account by that key, it's treated as a duplicate and isn't realigned.

With a quick action, you can merge two accounts from the account record page. To merge more than two accounts at once, use Connect APIs or batch jobs.

- **[Configure Manual Account Merge](https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge_configure_manual_merge.htm&release=264.0.0&type=5)**  
    Let your users manually merge two accounts by adding the Account Merge quick action to account record pages. First, create the Account Merge action, and then add it to the Account page layout.
- **[Merge Multiple Accounts by Using Connect APIs](https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge_merge_multiple_accounts_uisng_connect_apis.htm&release=264.0.0&type=5)**  
    The Account Merge feature provides Connect APIs to merge customer accounts in real time. You can integrate these APIs with any Salesforce capability or an external application to automate your merge processes.
- **[Merge Multiple Accounts by Using a Batch Job](https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge_merge_multiple_accounts_using_batch_job.htm&release=264.0.0&type=5)**  
    Use the Merge Account batch job to efficiently merge multiple accounts at once. This job retrieves all merge request records in Requested status and merges the corresponding accounts.
- **[Merge Two Accounts Manually](https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge_merge_accounts_manually.htm&release=264.0.0&type=5)**  
    Combine two duplicate account records from the account record page. Select a consolidated (winner) account, choose which field values to keep from each record, and merge them into a single, unified record.