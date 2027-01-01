---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 907176c45b115a8c624457040eda59a2e826aa20cd2d23b8bbbb3197abebcada
title: Merge Multiple Accounts by Using Connect APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_merge_merge_multiple_accounts_uisng_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge_merge_multiple_accounts_uisng_connect_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 850f7e8e33b4c71223adcae5703281758acde0e1dd046db83fe6db04fb07c511
description: The Account Merge feature provides Connect APIs to merge customer accounts in real time. You can integrate these APIs with any Salesforce capability or an external application to automate your merge processes.
products:
  - Life Sciences
release: "264"
---
# Merge Multiple Accounts by Using Connect APIs

The Account Merge feature provides Connect APIs to merge customer accounts in real time. You can integrate these APIs with any Salesforce capability or an external application to automate your merge processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Choose the API that best fits your integration's error-handling and data integrity requirements based on the details in the table.

   
| Connect API | Transaction Type | Error Handling | Best For |
| --- | --- | --- | --- |
| Merge Customer Accounts | Atomic | The entire transaction is rolled back if a single merge fails. All or nothing. | Scenarios where every merge in a batch must succeed together to ensure data consistency. |
| Merge Customer Accounts With Status | Non-Atomic | Partial success is allowed. Successful merges are committed even if others in the batch fail. | Processing large batches where individual failures don't affect the entire operation. |

## Merge Customer Accounts API

This API performs an atomic transaction. When you submit multiple account merges in a single request, the entire operation succeeds or fails as a single unit. If even one merge request is unsuccessful, the entire transaction is rolled back, and no accounts are merged. This ensures complete data integrity.

To use this API, provide values for the winningId and losingId fields, along with other required fields of the Merge Request object.

## Merge Customer Accounts with Status API

This API performs a non-atomic transaction to allow partial success. It processes each winning and losing account pair in a request independently. Successful merges are committed to the database, while any that fail don't stop the others from completing.

The API response returns the processing status for each individual merge attempt, allowing you to identify which specific merges succeeded or failed.

To identify accounts, you must provide values for one of these valid ID combinations for each merge request:

- winningId and losingId
- winningId and losingExternalId
- winningExternalId and losingId
- winningExternalId and losingExternalId