---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e518ecf6f923be98c1d43ad0ea67442e46c89441efc162359b85aa66d1dc97df
title: Set Up Sharing Rules for Retail Stores (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_setup_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_setup_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0869768082500bbd8c9469635e29778770bd1f753b04295aab93844b773b2530
description: Starting Spring ’21, the Retail Store and Account objects share a Master Detail relationship, which allows Retail Store to inherit sharing rules from Account. So, it’s not required to define custom sharing rules separately for Retail Store. We’ve added an attribute, isTopLevelWithMD, to the Retail Store object and made the default sharing model as Controlled by Parent.
products:
  - Consumer Goods
release: "264"
---
# Set Up Sharing Rules for Retail Stores (Base Model)

Starting Spring ’21, the Retail Store and Account objects share a Master Detail relationship, which allows Retail Store to inherit sharing rules from Account. So, it’s not required to define custom sharing rules separately for Retail Store. We’ve added an attribute, **isTopLevelWithMD**, to the Retail Store object and made the default sharing model as **Controlled by Parent**.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

If you have been using Consumer Goods before Spring ’21, your current sharing settings remain the way you’ve defined them. If you want to control the sharing from Account, you can do so by modifying the sharing settings option on the Retail Store object.