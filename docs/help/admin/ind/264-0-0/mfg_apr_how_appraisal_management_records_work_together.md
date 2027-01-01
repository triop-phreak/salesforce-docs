---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6fff3f531deefa96ef908870a64c9d8edaecc080db68b5cf72ede7d87a47633
title: How Appraisal Management Records Work Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_apr_how_appraisal_management_records_work_together.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_apr_how_appraisal_management_records_work_together.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07f2222b12a37f27c4ab6d2666bd4db2757a79304d922f69435ec0814c361deb
description: Sales reps can efficiently capture trade-in interest on behalf of customers or prospects, estimate trade-in values, and seamlessly process asset trade-ins through Appraisal Management. Understanding how different information is modeled in appraisal records is key.
products:
  - Manufacturing
release: "264"
---
# How Appraisal Management Records Work Together

Sales reps can efficiently capture trade-in interest on behalf of customers or prospects, estimate trade-in values, and seamlessly process asset trade-ins through Appraisal Management. Understanding how different information is modeled in appraisal records is key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Appraisals

The top-level record, initiated from Lead, Opportunity, Account, or Case record pages. It captures high-level details like the Purpose Type (for example, Trade-in, Sale), Validity End Date, and any Fee.

## Appraisal Items

Stores granular information for a specific asset in an appraisal. It includes details like Identification Number, Model Year, Model Name, Make Name, Serial Number, Usage, Condition Type, Ownership Type, and the Customer Asking Value. One appraisal record can have multiple Appraisal item records.

## Appraisal Item Add Ons

Specifies modifications, additional components, or attachments (for example, a heavy-duty bucket or software upgrade) that impact valuation accuracy.

## Appraisal Item Provider Valuations

​Stores valuation data from internal price books or external market sources (for example, blue book values).

## Appraisal Adjustments

Records created to modify the valuation based on inspection results or customer negotiations (for example, Markup or Discount).

## Appraisal Calculations

Determines the Final Value for each Appraisal Item (Initial Value + Item Adjustments) and the Final Appraisal Value (Item Final Values + Appraisal Adjustments).