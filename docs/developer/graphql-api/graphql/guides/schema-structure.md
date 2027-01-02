---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27a8caa060cd1bfe433c0f8e947d75636fb56fae1579c3214bf9acfbf5d32fe0
title: Schema Structure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/schema-structure.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/schema-structure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b0ec0762fea15753498db95d0f493c258a8316d327ef182e0ac84b1a9995a3a
products:
  - Salesforce Platform
---
# Schema Structure

Send your query by making a POST or GET HTTP request to the [`graphql` endpoint](https://developer.salesforce.com/docs/platform/graphql/references/graphql?meta=executeGraphQL):

```
https://{MyDomainName}.my.salesforce.com/services/data/v{version}/graphql
```

Replace these values:

- `MyDomainName`: A custom subdomain specific to a Salesforce org. For example, `companyname` creates the URL `https://companyname.my.salesforce.com`.
- `version`: A Salesforce API version in the format XX.X. For example, 57.0.

Within the Salesforce GraphQL schema, there are [a number of conventions](https://developer.salesforce.com/docs/platform/graphql/guide/schema-conventions.md) that the types adopt to ensure the schema performs as expected for your record data. For example, while most GraphQL servers don't include a version in the url to the GraphQL endpoint, the Salesforce GraphQL schema does.

**tip:** Explore and learn GraphQL API using [Altair GraphQL Client](https://developer.salesforce.com/docs/platform/graphql/guide/get-started-graphql.md) or using our [Postman Collection](https://developer.salesforce.com/docs/platform/graphql/guide/get-started-postman.md).
