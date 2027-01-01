---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5493cdb1d028c7bc23b739d9bd3ac240c0046a3449de4738ecbb1574bb0ef877
title: New Connect in Apex Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_connect_in_apex_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_classes.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c03327e9b7e236c7d712029dc89b435f965358fc49a1691ed87a54a4a1bf4e5
description: These classes are new.
products:
  - Cross Cloud
release: "262"
---
# New Connect in Apex Classes

These classes are new.

## Commerce

These new methods are in the `ConnectApi.CommerceCart` class.

Create a cart from an approved quote or duplicate a draft quote

Use the `createCartFromQuote(webstoreId, quoteId, cartFromQuoteInput)` method.

New input class: `ConnectApi.CartFromQuoteInput`

New output class: `ConnectApi.CartFromQuoteOutput`

Create a quote from an active cart

Use the `createQuoteFromCart(webstoreId, activeCartOrId, createQuoteFromCartInput)` method.

New input class: `ConnectApi.CreateQuoteFromCartInput`

New output class: `ConnectApi.CreateQuoteFromCartOutput`

These new methods are in the `ConnectApi.CommerceQuotes` class.

Create a quote from a product

Use the `createQuoteFromProduct(webstoreId, productId, createQuoteFromProductInput)` method.

New input class: `ConnectApi.CreateQuoteFromProductInput`

New output class: `ConnectApi.CreateQuoteFromProductOutput`

Initiate a quote renegotiation or decline a quote

Use the `updateQuote(webstoreId, quoteId, updateQuoteInput)` method.

New input class: `ConnectApi.updateQuoteInput`

New output class: `ConnectApi.UpdateQuoteOutput`

Get quote details for a user account

Use the `getQuoteDetail(webstoreId, quoteId, effectiveAccountId, fields)` method.

New output class: `ConnectApi.CommerceQuoteDetail`

Get all quotes for an account

Use the `getQuotes(webstoreId, effectiveAccountId, fields, sortParam, pageSize, pageToken, earliestDate, latestDate)` method.

New output class: `ConnectApi.CommerceQuoteCollection`