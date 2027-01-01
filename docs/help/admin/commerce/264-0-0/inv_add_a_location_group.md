---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40cdc4b6a8698d98c70530db50cae94877742c73ae1f53e2c8c64aaa1f180a45
title: Add a Location Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_add_a_location_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_add_a_location_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2a1a7c5b3a46c54e428fb47bfc9c6a646fe35dcf3e465e5f7f012bd7a3b8e7f
description: Add a location group to aggregate inventory availability across multiple locations.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Add a Location Group

Add a location group to aggregate inventory availability across multiple locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From the Navigation bar, open the Location Groups list view page.
2. Click **New**.
3. Complete the fields on the New Location Group page.
    1. For External Reference, enter a unique identifier for the location group. If you’re using B2C Commerce, this value matches the ID of the Inventory List on your B2C Commerce storefront.
    2. To include the location group when you commit changes to Omnichannel Inventory, select **Sync with OCI**.
    3. To enable the location group for Omnichannel Inventory, select **Enabled**.
4. Save your entries.
5. Commit your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_important.png)

Important Don’t upload inventory availability data while committed changes are pending. Before uploading availability data, verify that no location group changes are in progress by checking the async operation logs.

#### See Also

- [Manage Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_location_groups.htm&release=264.0.0&type=5 "Location groups represent sets of related locations. Assign locations to a location group. A location group provides an aggregate view of inventory availability across the locations in the group. Manage them using the Omnichannel Inventory Console.")