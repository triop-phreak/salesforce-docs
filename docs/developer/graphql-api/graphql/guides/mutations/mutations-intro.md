---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5e63e496f98b6d64498f2eabfdfe234c39fe47d02d7223dbd82daf51154dc6d
title: Mutations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/mutations/mutations-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/mutations-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb324e825a41e2085b159baaf6ae4f7bdca86449d5eb03a6702f40ad956bd859
products:
  - Salesforce Platform
---
# Mutations

| AVAILABLE API VERSION               |
| ----------------------------------- |
| Beta v59.0–65.0                     |
| Generally available v66.0 and later |

Besides [querying records](https://developer.salesforce.com/docs/platform/graphql/query/query-records.md) using the `Query` operation type, you can create, update, or delete record data with mutations using [the `Mutation` operation type](https://developer.salesforce.com/docs/platform/graphql/schema-conventions.md).

To execute a mutation, make a POST request. Mutations aren't supported in GET requests.

For more information, see [GraphQL Mutations](https://graphql.org/learn/queries/#mutations).
