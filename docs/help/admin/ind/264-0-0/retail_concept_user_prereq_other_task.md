---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b09ed51b83ea747a7a821493d5ab78109a8b1ee1d7659da1a0d358178c7c9f78
title: Prerequisites for Creating a Custom Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_user_prereq_other_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_prereq_other_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e223bfabf88439d6e8bda547ce00fe56271c88320786e35376c09d71ee8141b5
description: Before you create an other task type, you must create and associate these records.
products:
  - Consumer Goods
release: "264"
---
# Prerequisites for Creating a Custom Task

Before you create an other task type, you must create and associate these records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- Associate these to a Retail Store:
    - Products.
    - In-Store Locations: Associate every in-store location with an In-Store Location Category.
- Associate the Retail Store to a Retail Store Group.
- Define these while creating a Retail Store KPI:
    - Retail Store Group: Select the Retail Store Group that you have associated with the Retail Store.
    - In-Store Location Category: Select the In-Store Location Category that you used to create In-Store Locations. The In-Store Location Category sets up the link between an In-Store Location of a Retail Store and the Retail Store KPI.
    - Assessment Indicator Definition for Product or Product Category at the same In-Store Location Category.
    - Custom Context: Select the Custom object.