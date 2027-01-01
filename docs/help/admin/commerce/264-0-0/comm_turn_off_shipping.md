---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b809034133997299e69aecb8d05818bacbdeb0c82fed1b94948ab3f77708e19
title: Disable Shipping for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_turn_off_shipping.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_turn_off_shipping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a85cf33054c95e580d26b768b9017e31753e2211b23dd43556ffb881bee48b3
description: If you’re using managed checkout or native Salesforce shipping for custom checkout, you can turn off shipping for stores that don’t ship physical products. Turn off shipping for stores offering digital goods, service subscriptions, or in-store pickups.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Disable Shipping for a B2B Store

If you’re using managed checkout or native Salesforce shipping for custom checkout, you can turn off shipping for stores that don’t ship physical products. Turn off shipping for stores offering digital goods, service subscriptions, or in-store pickups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Settings** | **Checkout**.
3. Disable shipping.
    - If you’re using managed checkout, under Shipping, turn off Shipping Enabled.
    - If you’re using custom checkout, go to the Shipping tab and turn off Shipping Enabled.

#### See Also

- [Manage Shipping Zones and Rates for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_manage_shipping.htm&release=264.0.0&type=5 "Organize countries with similar shipping costs into shipping zones. A zone can include countries with different currencies. For each zone, you can set shipping rates based on the monetary value of the order or by weight.")
- [Set Up Salesforce Native Shipping for B2B Checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_native_shipping.htm&release=264.0.0&type=5 "Provide customers accurate shipping methods, including default free shipping, flat rates, and custom rates with the Salesforce native shipping service for your B2B store. To use the shipping service with B2B checkout, add the shipping service manually. You can create custom shipping zones and turn off shipping if you don’t sell physical goods.")