---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc1bf25022173c98450440e1ba7bdd0610f2f920b6c8fbb115fc83b39ea33282
title: Franchise Validations for Feeds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_franchise_feed_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_feed_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5ee297315d338784ad012c181b20c3d4273199cb997507b061fb4d34b074e4f
description: When a franchise admin uploads a feed, Point of Sale processes records only for stores that belong to the admin's franchise group.
products:
  - Commerce
release: "264"
---
# Franchise Validations for Feeds

When a franchise admin uploads a feed, Point of Sale processes records only for stores that belong to the admin's franchise group.

## Store Associate Feed Validation

When a franchise admin uploads a store associate feed, POS compares the stores in the feed with the franchise group assigned to the admin. POS processes records only for stores in the admin's franchise group. For the feed format, see [Store Associate Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_ass.htm&release=264.0.0&type=5 "The store associate feed drives the functionality that creates store associates for all stores. If an associate exists in Point of Sale, all of the data is updated with content from the file.").

Point of Sale doesn't process records for these stores:

- Stores that belong to another franchise group
- Stores without a franchise group

The feed upload completes, but the feed log shows an error for each store that the admin doesn't have permission to run feeds for.

## Example

A franchise admin assigned to Franchise 2 uploads a store associate feed. The feed includes these stores.

 
| Store | Result |
| --- | --- |
| The New York store, assigned to Franchise 2 | Point of Sale processes the record. |
| Stores 86 and 16, assigned to Franchise 1 | Point of Sale returns an error that the admin doesn't have permission to run feeds for the store. |
| Store 295, not assigned to a franchise group | Point of Sale returns an error that the admin doesn't have permission to run feeds for the store. |

#### See Also

- [_Salesforce Help:_ Manage Franchises in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_manage_franchises.htm&release=264.0.0&type=5 "Franchise management in Point of Sale enables centralized oversight of corporate-owned and franchise stores while granting franchise operators controlled access to their specific locations.")