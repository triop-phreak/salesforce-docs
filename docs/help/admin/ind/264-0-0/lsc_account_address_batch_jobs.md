---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50166a2f82c5e9a173c8f6528ff22c385c538aa60f8dcaa31ed3b0073bb63ea7
title: Batch Jobs for Account Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_address_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a85e4de4732a8d8af8d25d1e75223050931bdd299ff14cbe304d9adde0f8d9d
description: Account Address batch jobs are designed to process large volumes of records and help you overcome the governor limits faced by trigger handlers.
products:
  - Life Sciences
release: "264"
---
# Batch Jobs for Account Address

Account Address batch jobs are designed to process large volumes of records and help you overcome the governor limits faced by trigger handlers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Account Address Primary Batch

This batch job marks a single primary address for an account and is an alternative to the Account Address Primary Handler Trigger. If there are multiple addresses present, then the last modified address is marked as primary.

## Provider Account Territory Information Job

This batch job creates provider account territory information records. It also calculates year-to-date visits, next visit, and last visit values for those records.

After the batch job creates provider account territory records, it automatically populates the preferred address field based on associated contact point address records.

- If an associated contact point address record is marked as primary, the job uses that address.
- If multiple contact point address records are marked as primary, the job uses the last modified record marked as primary.
- If no contact point address record is marked as primary, the job uses the last modified non-primary record.
- If no associated contact point address records exist, the preferred address field remains blank.