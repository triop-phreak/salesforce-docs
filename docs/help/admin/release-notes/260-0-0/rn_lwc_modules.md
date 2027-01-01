---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9872f316023650606510be846f844c201690fd170b5c612a68adf46f9d5440f9
title: New and Changed Modules for Lightning Web Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_lwc_modules.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_modules.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de41125a4758c59b486fa065b380ebf78eef7a1e33e5e678ac0bbf482b0bddc6
description: These modules have changes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Modules for Lightning Web Components

These modules have changes.

## New Modules

These modules are now available.

lightning/industriesConfigureApi

Uses the Configuration API of Revenue Management to manage the configuration, pricing, and lifecycle of carts and cart items, retrieve product, category, and bulk product details, and manage saved configurations and rules.

## Changed Modules

These modules have changes.

lightning/graphql

This method is new.

- `executeMutation`—Create, edit, or delete record data from your JavaScript code. Use `executeMutation` imperatively with these parameters.
    
    - `query`—Parsed GraphQL query. Parse the query using the `gql` JavaScript template literal function. `gql` parses the GraphQL query into a format that `executeMutation` can use. `gql` isn’t reactive.
    - `variables`—An object that provides GraphQL variables for the query.
    
    For more information, see [GraphQL API](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_graphql.htm&release=260&type=5 "See what’s new with GraphQL API.").

lightning/navigation

Use the new `standard__flow` `PageReference` type. See [Navigate to Flows in Lightning Experience from Custom Lightning Components](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_extend_standard_flow_pageReference_type.htm&release=260&type=5 "You can now navigate to a screen flow or autolaunched flow in Lightning Experience from a custom Aura or Lightning web component. Your Lightning component developer uses the Aura lightning:navigation component or the lightning/navigation Lightning web component to navigate to the new Standard Flow PageReference type or generate a URL from the PageReference type.").

#### See Also

- [_Lightning Web Components Developer Guide_: LWC API Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-api-modules.html)
- [_Lightning Web Components Developer Guide_: GraphQL API Wire Adapter](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-graphql-module.html)