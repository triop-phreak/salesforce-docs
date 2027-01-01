---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39d968f5b0c5b31ff630cf64b62fecd95ae36a4aa007b3605998ed18bfa732ad
title: Considerations for Buyer Group Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_buyer_group_extensibility_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_group_extensibility_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0afcb71f0228e13173b5c8afbd2a79343cb60ea19ef0b48113ea814ff63007e3
description: As you turn on buyer group extension, keep these considerations in mind.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Considerations for Buyer Group Extension

As you turn on buyer group extension, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- The number of buyer groups that can be assigned to a user is determined by the limit set in your Salesforce org. See [Shopper Buyer Groups and Accounts Data Limits Groups](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-shopper-buyer-groups-accounts-limits.html).
- Support for B2B stores and D2C stores with custom checkout enabled. D2C stores using managed checkout don’t support buyer group extensibility. See [Configure Custom Checkout for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_custom_checkout.htm&language=en_US).
- If enabled, caching can delay the process of buyer group assignments. To make sure buyer group extensibility functions properly and to prevent caching-related issues, disable both Salesforce Content Delivery Network (CDN) and Salesforce Edge Network. Test these changes in your sandbox org before applying them in production. In Setup, go to My Domain and disable both these options. See [Considerations for the Salesforce CDN](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_considerations.htm&language=en_US) and [Considerations for Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_considerations.htm&language=en_US).