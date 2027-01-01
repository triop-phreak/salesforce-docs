---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f4b4d61431ff7ca2b9acc3d55446d4e8fae1035a75db9241676ea8d6e5e6b004
title: ConnectApi.WishlistsSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_wishlist_summaries.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_summaries.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14f05509e5dbd300a4cdeeed7e810ded6a387e0593376768961a4714662b7684
description: List of wishlist summaries and the displayed list for the context user.
---
# ConnectApi.WishlistsSummary

List of wishlist summaries and the displayed list for the context user.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| displayedList | [ConnectApi.​Wishlist](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist.htm "Wishlist, including summary and items.") | Oldest wishlist displayed for the context user. | 49.0 |
| summaries | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​WishlistSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_summary.htm "Summary of a wishlist.")\> | Summary of wishlists belonging to the context user. | 49.0 |
| wishlistCount | Integer | Total number of wishlists belonging to the context user. | 49.0 |