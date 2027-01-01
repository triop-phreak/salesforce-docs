---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec329128d32050f8a97515b6e72db734745caf07beeb01380a306e7d54901d9e
title: GraphQL Wire Adapter Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/wire/graphql-wire-lwc-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1569fd87a42629a69defe974cd2d6152de736b82e70a6ecb191da91a9f644aca
products:
  - Salesforce Platform
---
# GraphQL Wire Adapter Limitations

The GraphQL wire adapter isn’t currently supported for variables in [directives](https://graphql.org/learn/queries/#directives) such as using `@skip` and `@include`.

Features and capabilities in the GraphQL API can take several releases to be available in the GraphQL wire adapter.

Consider these additional limitations.

- If you’re supporting Mobile Offline use cases, you must use the `lightning/uiGraphQLApi` LWC module.
- If using [pagination with an upper-bound limit](https://developer.salesforce.com/docs/platform/graphql/paginate-use-upperbound.md), the wire adapter expects the upper-bound limit to stay constant for a given paginated collection.
- If your GraphQL query fails prefetch in the Salesforce mobile app, Salesforce Field Service (SFS), or Mobile Offline, you must continue to use metaschema directives in your GraphQL query for [referential integrity](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-namespace.md#referential-integrity) and [offline priming](https://help.salesforce.com/s/articleView?id=service.mfs_offline_parent.htm) functionality. See _Known Issue_: [GraphQL query fails prefetch with an "Unknown Field" warning](https://issues.salesforce.com/issue/a028c00000xGGwE/graphql-query-fails-prefetch-with-an-unknown-field-warning).

## See Also

[Feature Limitations of Offline GraphQL](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_graphql_limitations.htm)
