---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 141df6354378b0e8758b97fb58d1b96e4dd4a662358d1ab2175aac017d452732
title: Automated Order Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_automated_order_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_automated_order_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25e4c9c7e7e2dca1fad8c7250284a119a0d402fbb37657fc6ee56f51f8e80db7
description: You can use autolaunched flows to route orders to fulfillment locations. Order Management includes some flow core actions that you can use to implement configurable routing rules. These actions work together by first identifying locations that can fulfill an order and then determining which locations are closest to the recipient. You can also access this functionality using the Connect API.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Automated Order Routing

You can use autolaunched flows to route orders to fulfillment locations. Order Management includes some flow core actions that you can use to implement configurable routing rules. These actions work together by first identifying locations that can fulfill an order and then determining which locations are closest to the recipient. You can also access this functionality using the Connect API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Minimize Splits Routing Rule

The Find Routes with Fewest Splits action evaluates an order’s product quantities against available inventory to determine the smallest set of locations that can combine to fulfill the order. The action executes up to 1,000,000 times, or until finding 10,000 location combinations that meet the allocation criteria.

To use this action, provide this information.

- List of ordered product quantities
- List of available product quantities at individual locations
- Optionally, the maximum number of splits

The action compares the ordered quantities to the available quantities to determine potential fulfillment options. It starts by looking for single locations with sufficient inventory to fulfill the entire list of ordered products. If it finds any, it returns them in a list. If it doesn't find any, it looks for pairs of locations whose combined inventory can fulfill the order. If it finds any pairs, it returns a list of them. If it doesn't find any, it looks for sets of three locations, and so on.

If you specify the maximum number of splits, the maximum number of locations in a single combination is one more than the split number. For example, if you specify a maximum of two splits, the action looks for single locations, pairs of locations, and trios of locations that can fulfill the order.

## Closest Proximity Routing Rule

The Order Routing Rank by Average Distance action evaluates sets of locations to determine which set has the shortest average delivery distance based on the recipient’s postal code. When calculating distances, this rule uses a location’s Visitor Address field as the address.

To use this action, provide this information.

- Recipient's country code and postal code
- List of fulfillment location sets
- Optionally, a distance unit and sort order for the results

For each set of locations, the action calculates the straight-line distance from each location to the recipient's postal code, then calculates their average. It then returns the location sets, sorted by their average distance to the recipient.

#### See Also

- [Order Fulfillment](https://help.salesforce.com/s/articleView?id=commerce.om_order_fulfillment.htm&release=264.0.0&type=5 "The order fulfillment process streamlines the allocation, assignment, picking, packing, and shipment of order items.")
- [Distributed Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_distributed_order_management.htm&release=264.0.0&type=5 "Order Management includes tools for distributing orders across your fulfillment network based on custom business logic. If you use Salesforce Omnichannel Inventory, you can also incorporate its availability features into your order routing process.")
- [Omnichannel Inventory](https://help.salesforce.com/articleView?id=inv_omnichannel_inventory.htm&language=en_US)