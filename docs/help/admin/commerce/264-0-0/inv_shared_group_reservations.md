---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22a9d14877c3170f019fcf955ae1ac1c465296736c18a24797a324d5c4b33082
title: Shared Group Reservations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_shared_group_reservations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_shared_group_reservations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79015319f1f4deb86a3dc6029e176571a481c8c92407660ad7693b71a5c66967
description: When an order is placed, Omnichannel Inventory reserves inventory to fill that order. Because a reservation can be held at a location group, the system considers that one or more of the group’s member locations can also be a member of another location group. Before the reservation is routed to an individual location, the system first attempts to allocate a location group reservation to individual locations that aren’t shared.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Shared Group Reservations

When an order is placed, Omnichannel Inventory reserves inventory to fill that order. Because a reservation can be held at a location group, the system considers that one or more of the group’s member locations can also be a member of another location group. Before the reservation is routed to an individual location, the system first attempts to allocate a location group reservation to individual locations that aren’t shared.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If the non-shared locations are full or not available, the reservation is allocated to a shared location. The reservation is then included in the location’s other location group reservation counts. Because the common location is a potential option to fulfill the order, the reservation is held at all groups where product availability can be impacted by the reservation. When reservations fall into this state, they’re counted as shared group reservations in the Omnichannel Inventory Availability API responses.

After routing occurs to an individual location, the reservation is reflected only in that location, and the resulting availability is aggregated up into the impacted location groups. When the reservation is fulfilled, all reservation counts are cleared.

#### See Also

- [Locations and Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_locations_and_location_groups.htm&release=264.0.0&type=5 "Omnichannel Inventory aggregates inventory availability information across locations and location groups. Use the Omnichannel Inventory Console to add, edit, and delete locations, location groups, and location group assignments. Search, sort, and filter data in the list views, or customize the list views to show only the records or data that you want.")