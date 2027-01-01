---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7cceb7db4e36208a605da9de6f509c13ebfd2628c67888465f67384f58244643
title: ConnectApi.WishlistSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_wishlist_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87b9eb37fc04f6f5fb23945e8ad41f12f986928aeb88ffbce1e9c2ec6356f208
description: Summary of a wishlist.
---
# ConnectApi.WishlistSummary

Summary of a wishlist.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| createdDate | Datetime | Created date for the wishlist in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z. | 49.0 |
| id | String | ID of the wishlist. | 49.0 |
| modifiedDate | Datetime | Last modified date of the wishlist in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z. | 49.0 |
| name | String | Name of the wishlist. | 49.0 |
| wishlistProductCount | Integer | Unique product count in the wishlist. | 49.0 |

#### See Also

- [ConnectApi.Wishlist](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist.htm "Wishlist, including summary and items.")
- [ConnectApi.WishlistsSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_summaries.htm "List of wishlist summaries and the displayed list for the context user.")