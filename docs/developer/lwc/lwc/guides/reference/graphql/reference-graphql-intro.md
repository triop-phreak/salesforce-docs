---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00d22c30c0232c6a56eb3f2b4d52ec81a411ac68c2ec2006d0f2b5cebdbf19d5
title: GraphQL API Wire Adapter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/graphql/reference-graphql-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 644f220e1dca5a5f409fdff7054981d1b50c52cd0b382b8bf155755d395d6d15
products:
  - Salesforce Platform
---
# GraphQL API Wire Adapter

Fetch data using the GraphQL API wire adapter for LWC, which comes with client-side caching and data management capabilities.

`lightning/graphql` (v2) supersedes the `lightning/uiGraphQLApi` (v1) module. Here are several differences between the modules:

- `lightning/graphql` provides newer features, such as optional fields, dynamic query construction, and mutations.
- `lightning/graphql` enables you to trigger a refresh of the query results by calling the `refresh` method on the emitted data.
- `lightning/uiGraphQLApi` supports Mobile Offline use cases, but `lightning/graphql` doesn’t.
- `lightning/uiGraphQLApi` enables you to trigger a refresh of the query results by calling the `refreshGraphQL(result)` function.

**note:** The terms v2 and v1 are annotations that are used only in documentation to highlight the difference and recency of the modules.

## GraphQL API Wire Adapter Comparison

This table compares the GraphQL API wire adapters and the features they support.

| GraphQL API Wire Adapter Feature | `lightning/uiGraphQLApi` (v1)              | `lightning/graphql` (v2)                   |
| -------------------------------- | ------------------------------------------ | ------------------------------------------ |
| Mobile Offline                   | ![Yes](https://developer.salesforce.com/media/checkmark.png) |                                            |
| Standard GraphQL API features    | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Optional fields                  |                                            | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Dynamic query construction       |                                            | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Mutation operations              |                                            | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

For usage details, see these references.

- [`lightning/graphql`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-graphql-module.md)
- [`lightning/uiGraphQLApi`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-graphql-api.md)

**See Also**

- [_GraphQL API Developer Guide_: GraphQL Wire Adapter Best Practices](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-best.html)
- [_GraphQL API Developer Guide_: When to Use GraphQL Wire Adapter](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-when.html)
- [_GraphQL API Developer Guide_: GraphQL Wire Adapter Limitations](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-limitations.html)
