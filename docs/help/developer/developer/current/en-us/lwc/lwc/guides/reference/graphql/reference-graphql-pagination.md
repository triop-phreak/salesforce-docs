---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23ff4e80edcda0e373c0efffb297fbf3adb288737bd8af4150d96c179e0469eb
title: Pagination
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/graphql/reference-graphql-pagination.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-pagination.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cfc9d9ff869db2cdecc25cdaf9ab48c3321e503e4ed25f4274e0d5fd188c791
products:
  - Salesforce Platform
---
# Pagination

Page through your query results and control the number of results you want to return each time.

The GraphQL wire adapter follows the [GraphQL Cursor Connections Specification](https://relay.dev/graphql/connections.htm) for pagination.

To specify the number of records to return, use the `first` argument. The default number is 10.

If `hasNextPage` is true, you can supply the value of `endCursor` to the `after` argument of a subsequent query to request the next page of results.

**note:** Backward pagination arguments `last` and `before` are currently not supported.

To create a query with cursor information, use the [`query` parameter of the GraphQL wire adapter](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql.md).

```javascript
query operationName {
  uiapi {
    query {
      Account (first: 8, after: "endCursorFromPreviousQuery") {
        edges {
          node {
            Id
            Name {
              value
            }
          }
        }
        totalCount
        pageInfo {
          endCursor
          startCursor
          hasNextPage
          hasPreviousPage
        }
      }
    }
  }
}
```

This example response contains cursor information.

```nolang
{
  "data": {
    "uiapi": {
      "query": {
        "Account": {
          "edges": [
            {
              "node": {
                "Id": "001RM000005ZclBYAS",
                "Name": {
                  "value": "GenePoint"
                }
              }
            },
            {
              "node": {
                "Id": "001RM000005Zcl6YAC",
                "Name": {
                  "value": "United Oil"
                }
              }
            }
          ], // 6 more node objects here removed for brevity
          "totalCount": 8,
          "pageInfo": {
            "endCursor": "djE6Nw==",
            "startCursor": "djE6MA==",
            "hasNextPage": true,
            "hasPreviousPage": false
          }
        }
      }
    }
  },
  "errors": []
}
```

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has many GraphQL API examples. Look for components that start with `graphql`, such as [graphqlPagination](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/graphqlPagination).

**See Also**

- [_GraphQL API Developer Guide_: Pagination](https://developer.salesforce.com/docs/platform/graphql/guide/query-record-objects.html#pagination)
- [_GraphQL API Developer Guide_: Use GraphQL API with Lightning Web Components](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc.html)
