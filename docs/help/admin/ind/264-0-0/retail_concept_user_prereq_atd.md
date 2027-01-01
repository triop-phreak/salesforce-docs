---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0835876f412f736f4258d1e0ba071843a94b292e53b3fe370e68365aeec2b3a7
title: Prerequisites for Creating an Inventory Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_user_prereq_atd.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_prereq_atd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50e5f234c3fce235c69b8ac8a7d14a708c9aa99df92624ddfb63e2219dda0066
description: Before you create an inventory check task type, you must create and associate these records.
products:
  - Consumer Goods
release: "264"
---
# Prerequisites for Creating an Inventory Check

Before you create an inventory check task type, you must create and associate these records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- Associate these records to a Retail Store:
    - Products.
    - In-Store Locations: While associating an In-Store Location with a Retail Store, ensure to associate every In-Store Location with an In-Store Location Category.
- Associate the Retail Store to a Retail Store Group.
- Define these records while creating a Retail Store KPI:
    - Retail Store Group: Select the Retail Store Group that you associated with the Retail Store.
    - In-Store Location Category: Select the In-Store Location Category that you used to create In-Store Locations. The In-Store Location Category sets up the link between an In-Store Location of a Retail Store and the Retail Store KPI.
    - Assessment Indicator Definition for Product or Product Category at the same In-Store Location Category.