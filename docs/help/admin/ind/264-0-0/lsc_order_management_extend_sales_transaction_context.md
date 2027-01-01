---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab84fc71962375b56f8eec42d30a7b4b4689ddf933cd2f375d3f91aae16f2946
title: Extend Sales Transaction Context
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_extend_sales_transaction_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_extend_sales_transaction_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09ff5d0efe7233034302d9dc0b92f0626b5878c4245693d5459f5c2df7ef8edb
description: Configure your account and product data so that pricing engines and APIs retrieve accurate information quickly.
products:
  - Life Sciences
release: "264"
---
# Extend Sales Transaction Context

Configure your account and product data so that pricing engines and APIs retrieve accurate information quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

SalesTransactionContext is a predefined context definition that maps sales transactions to objects, such as Quote, Asset, and Order. Extend the standard definition to preserve the nodes and attributes your custom configuration needs.

A field's value persists on iPad only if the field is included in an active Sales Transaction Context. This applies to standard fields as well as custom fields, and to the Quote header as well as quote lines. So, if you create a custom field, add it to an active Sales Transaction Context.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important If you use Life Sciences workflow to lock quotes by record type, make sure RecordTypeId is included in your Sales Transaction Context. If it isn't mapped, a quote's record type can be cleared when the quote is saved on iPad — and the workflow path scoped to that record type no longer applies, so quote locking silently stops working for that quote.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note When you map fields into your extended context, check for context tags with similar or identical names. Mapping the wrong tag doesn't raise an error; the pricing engine just skips that calculation, so the value you expected doesn't apply.

#### See Also

- [Extend and Map Sales Transactions in Revenue Management](https://help.salesforce.com/s/articleView?id=ind.qocal_extend_your_transactions_with_custom_field_support.htm&type=5&language=en_US)