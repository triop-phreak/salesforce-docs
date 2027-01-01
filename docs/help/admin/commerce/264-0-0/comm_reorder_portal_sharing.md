---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f047796324a4518841bfb8d11c91ff16de8dbf54a88625eef4ce612250df6f4
title: Sharing Settings for a Commerce Reorder Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_reorder_portal_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_reorder_portal_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8aedfce1ce656a1aff50b601c336e37a340f1edf36985854809e80565a02f063
description: When a rep invites a contact to a reorder portal, the action creates order summary records for the context order and the past year of order records associated with the contact. Make sure that both the sales rep and reorder portal buyer have read access to these order summary records.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Sharing Settings for a Commerce Reorder Portal

When a rep invites a contact to a reorder portal, the action creates order summary records for the context order and the past year of order records associated with the contact. Make sure that both the sales rep and reorder portal buyer have read access to these order summary records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

By default, the Commerce Reorder Portal Inviter license provides read access to order summaries. However, certain licensing and CRUD permission configurations require additional setup.

## Reorder Portal Buyer

The default sharing settings for a reorder portal buyer depend on the buyer’s license type and the external sharing settings for order summaries.

- If the buyer has a Customer Community Plus license, they receive read access to order summary records, and no action is needed.
- If the buyer doesn’t have a Customer Community Plus license and external sharing settings for order summaries are private, create a sharing set using the B2B Reordering Portal Buyer Profile and OrderSummary entity. See [Create a Sharing Set](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&type=5&language=en_US). When defining sharing criteria, provide Read Only access if User.Contact equals OrderSummary.OriginalOrder.CustomerAuthorizedBy.
- If the buyer doesn’t have a Customer Community Plus license, external sharing settings for order summaries are Controlled by Parent, and external sharing settings for orders are private, create a sharing set. Use the B2B Reordering Portal Buyer Profile and Order entity. When defining sharing criteria, provide Read Only access if User.Contact equals Order.CustomerAuthorizedBy, Order.Contract.CustomerSigned, or Order.Quote.Contact.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important Make sure that any field you map to User.Contact in the sharing set gets populated in your org’s order records.

## Sales Rep

The default sharing settings for a sales rep depend on the rep’s access to orders and the internal sharing settings for order summaries.

- If the rep owns the context order, they receive read access to the order summary records, and no action is needed.
- If the rep doesn’t own the context order and internal sharing settings for order summaries are private, grant them read access to order summaries. Use Sharing Settings, Sharing Rules, or Manual Shares.
- If the rep doesn’t own the context order, internal sharing settings for order summaries are Controlled by Parent, and internal sharing settings for orders are private, grant them read access to orders. Use Sharing Settings, Sharing Rules, or Manual Shares.

#### See Also

- [B2B Licenses and Allocations](https://help.salesforce.com/s/articleView?id=commerce.comm_b2b_licenses.htm&release=264.0.0&type=5 "B2B Commerce licenses are based on either your anticipated gross merchandise volume (GMV) or the number of orders placed to your store (per purchased order, or PPO). Each license includes allocations for orders, stores, storage, and other resources. You can purchase as many licenses as you need, but you can’t mix license types. For example, you can’t combine a Standalone and a Standalone Plus license, or a GMV and a PPO license.")