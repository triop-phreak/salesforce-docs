---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5955bcf3a77499768f00524f0691721803ca4a1dfded8f0003ba406de8fa91e1
title: Prerequisites for Creating a Promotion Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_user_prereq_promo_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_prereq_promo_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed521fcc662b56e9c142a61b9dc675c6a66bd879d59d17bf24a17f69e183ba50
description: Before you create a promotion check task type, you must create and associate these records.
products:
  - Consumer Goods
release: "264"
---
# Prerequisites for Creating a Promotion Check

Before you create a promotion check task type, you must create and associate these records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- Create a Promotion.
- (Optional) Associate the following to a Retail Store:
    - Products.
    - In-Store Locations: Associate every in-store location with an In-Store Location Category.
- (Optional) Add a promotion channel.
- Associate the Retail Store to a Retail Store Group.
- Define the following while creating a Retail Store KPI:
    - Retail Store Group: Select the Retail Store Group that you’ve associated with the Retail Store.
    - In-Store Location Category: Select the In-Store Location Category that you used to create In-Store Locations. The In-Store Location Category sets up the link between an In-Store Location of a Retail Store and the Retail Store KPI.
    - Assessment Indicator Definition for Product or Product Category at the same In-Store Location Category.