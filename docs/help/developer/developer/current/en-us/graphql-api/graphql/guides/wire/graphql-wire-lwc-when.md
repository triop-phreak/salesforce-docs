---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0894accec3b153287bbcbbf7934f0abb917d747bbcb5a9279c308c983f2060d8
title: When to Use GraphQL Wire Adapter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/wire/graphql-wire-lwc-when.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-when.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ef3da9e20b16f496d22497f33eece4f6d5e02714415a057154652ffde214a61
products:
  - Salesforce Platform
---
# When to Use GraphQL Wire Adapter

The GraphQL wire adapter provides numerous game changing benefits, such as a single endpoint with data aggregation across multiple resources. It speeds up your UI development for working with Salesforce data, and it’s a great tool for these popular use cases.

- Optimize your apps by minimizing the number of requests that’s needed to fetch specific data for users with bandwidth and speed constraints.
- Your Lightning web components can query exact objects and fields without any redundant data, making your app transactions lightweight and performant.
- Pagination with cursor and offset information enables you to query and present your data with ease and efficiency, especially when working with large data sets.

## GraphQL Wire Adapter Alternatives

LWC provides several other ways to work with Salesforce records, such as the Lightning Data Service (LDS) wire adapters, `lightning-*-form` base components, and Apex.

The LDS adapters in [the `lightning/ui*Api` module](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.html) provide the only way to create, edit, or delete records. You can work with multiple records using multiple functions where each operation is an independent transaction. Using LDS wire adapters can require multiple round trips to the server and a combination of several wire adapters to request your data.

Other adapters in the `lightning/ui*Api` module provide the ability to retrieve record data if you know the IDs of the records. When these adapters perform the function you need, they’re more efficient than the GraphQL wire adapter. They can’t, however, express the complex filtering, sorting, and relationship traversals that are possible with a single GraphQL query.

Apex is helpful if your object isn’t supported by UI API or if you want to run an operation in system context without user permissions, sharing rules, or field-level security. You can use Apex to work with multiple records in a single transaction.

## See Also

[LWC Dev Guide: Data Guidelines](https://developer.salesforce.com/docs/platform/lwc/guide/data-guidelines.html)
