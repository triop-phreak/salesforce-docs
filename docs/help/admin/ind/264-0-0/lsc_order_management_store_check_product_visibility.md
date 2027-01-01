---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6a893d4b5abac9b3384f01fe1906fdee8451de37d76f68067d2ceca74b03cdb
title: Product Visibility for Store Check Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_product_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_product_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e6205f0d80b53db9180acd20d0f761f96fd3015836c1911b8be1ada31fe1ab4
description: The action plan template (APT) to assortment assignment determines which products your reps see for each store check task. Link an APT to an assortment to set the product scope for that task, and let the Life Sciences Commercial mobile app merge or separate tasks automatically based on your assignments.
products:
  - Life Sciences
release: "264"
---
# Product Visibility for Store Check Tasks

The action plan template (APT) to assortment assignment determines which products your reps see for each store check task. Link an APT to an assortment to set the product scope for that task, and let the Life Sciences Commercial mobile app merge or separate tasks automatically based on your assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Link Action Plan Templates to Assortments to Scope Products

To show different products for different tasks, create a separate APT for each task.

Assign each APT to an assortment or a store assortment. This assignment defines the product scope for that task before a rep opens the store check on an iPad. The assortment you link to an APT determines exactly which products the app shows for that template's tasks.

When you link an APT directly to an assortment and not to a store assortment, you set the product scope at the template level, rather than at the store level. So, every store that has the assortment, uses the same APT, and therefore, gets the same product scope for that task.

## See Different Products on Separate Tabs for Distinct Tasks

When a rep opens a store check, the Life Sciences Commercial mobile app requests the products linked to the assortment assigned to each APT. Tasks from different APTs appear as separate tabs, and each tab shows only the products from its own assigned assortment. Reps see only the products relevant to the task that they're working on.

## Merge Product Lists When Tasks Overlap Across Templates

If two APTs contain the same task, the Life Sciences Commercial mobile app merges the task into a single tab instead of showing it twice. In this shared tab, the product list is the union of all products from both assigned assortments.

## Assign Multiple Templates or Assortments to One Store

Some store checks require multiple tasks, each with a different product set. To support this, assign multiple APTs to the same assortment, or assign multiple assortments to the store.