---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be8fb878fd61738bb3db23d223d7d99ce2f560eb96e060a775d1a6059b804fef
title: New Invocable Actions in Enterprise Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_new_invocable_actions_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_new_invocable_actions_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03871b5a0fb580ff06f0eafc5cfa351602e714b8ee2e431225b800c2bfefe202
description: Do more with the new invocable actions in Enterprise Sales Management.
products:
  - Cross Cloud
release: "264"
---
# New Invocable Actions in Enterprise Sales Management

Do more with the new invocable actions in Enterprise Sales Management.

Create a quote

Use the b2bCmexCreateQuote invocable action to create a quote. Specify an existing opportunity ID, or provide opportunity fields to create a new opportunity.

Create quote members

Use the b2bCmexCreateQuoteMembers invocable action to create multiple quote members on a quote, with optional duplicate checking.

Add products to the enterprise cart

Use the b2bCmexAddProductsToCart invocable action to add multiple products to a quote or order, with support for attributes, members, and groups.

Get quote line item product and attribute details

Use the b2bCmexGetQliProductDetails invocable action to get product and attribute details from quote line items.

Convert assets to a quote in batch

Use the b2bCmexAssetToQuoteInBatch invocable action to convert assets to quote line items and create quote members in a batch.

#### See Also

- [Salesforce Help: _Invocable Actions for Enterprise Quoting with Agentforce_](https://help.salesforce.com/s/articleView?id=ind.comms_invocable_actions_for_enterprise_quoting_with_agentforce.htm&language=en_US)