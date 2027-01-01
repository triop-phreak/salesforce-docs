---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 801996138008211282f02aebbec760dcb327bb7253e1bcf410ba2399066d08bd
title: Query Records with GraphQL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/query/query-records.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/query-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2aa53b5b557d9e3c41a5fe58794c84a8f8388c9bee18b55ce152b92620d812eb
products:
  - Salesforce Platform
---
# Query Records with GraphQL

The GraphQL API schema contains a subset of types that allow you to query records. With the `RecordQuery` type, each Salesforce object corresponds to a `RecordQuery` field of the same name, such as `Account` or `Case`. You can [filter](https://developer.salesforce.com/docs/platform/graphql/filter/filter.md) records with the `where` argument, [order](https://developer.salesforce.com/docs/platform/graphql/order.md) results with the `orderBy` argument, and [paginate](https://developer.salesforce.com/docs/platform/graphql/paginate.md) through the response using the Relay Connection specification.
