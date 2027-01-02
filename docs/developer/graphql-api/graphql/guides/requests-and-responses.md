---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98e204bcb527c32bd88a04746c6b6537a4996b47fe22f155ff71fad4eb0ecf34
title: GraphQL Request and Response Structure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/requests-and-responses.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/requests-and-responses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bb474c5d8a37ce9d17367a37cc98242fd73ecc70ff79ab4e340a113017bd144
products:
  - Salesforce Platform
---
# GraphQL Request and Response Structure

GraphQL API is an alternative to a traditional REST API, but operates similarly. To execute a query, make a POST request to the GraphQL endpoint, available at `https://{MyDomainName}.my.salesforce.com/services/data/v{version}/graphql`. For read-only queries, make a GET request to the same endpoint.

Replace these values:

- `MyDomainName`: A custom subdomain specific to a Salesforce org. For example, `companyname` creates the URL `https://companyname.my.salesforce.com`.
- `version`: A Salesforce API version in the format XX.X. For example, 69.0.

For a collection of sample queries, connect to the [Salesforce Developer Postman Collection](https://developer.salesforce.com/docs/platform/graphql/guide/get-started-postman.md).

For a deep dive into the types involved in the request and response, see the [API Reference](https://developer.salesforce.com/docs/platform/graphql/references/graphql?meta=Summary).

## Request Headers

Include these HTTP headers in POST and GET requests.

- `Authorization` - Required. Your API access token in the format `Bearer YourAccessToken`. See [Authorization](https://developer.salesforce.com/docs/platform/graphql/guide/authorization.md).
- `Content-Type` - Required for POST requests. Set to `application/json`.
- `Accept-Language` - Optional. The language for labels in the response, for example, `fr`. If you omit this header, labels are returned in the user’s language. This header is available in API v68.0 and later, and for `recordLayouts` in API v69.0 and later. See [Localize Responses with the Accept-Language Header](https://developer.salesforce.com/docs/platform/graphql/guide/localization.md).

## POST Requests

The GraphQL request body has four parts. The `query` field contains the GraphQL query as a string. Optionally, use the `operationName` field to indicate which query to execute. Provide the `operationName` field if the query has multiple queries or mutations, to specify which query or mutation to execute. If the query defines any variables, include them as a map under the `variables` field. Finally, if the query uses extensions, include them as a map under the `extensions` field.

Here's a simple request to execute a query.

```json
{
  "query": "query accounts {
      uiapi {
          query {
              Account {
                  edges {
                      node {
                          Id
                          Name {
                              value
                          }
                      }
                  }
              }
          }
      }"
}
```

This request specifies that the `contacts` query is the one query executed of the two defined in the document.

```json
{
  "query": "query accounts {
      uiapi {
          query {
              Account {
                  edges {
                      node {
                          Id
                          Name {
                              value
                          }
                      }
                  }
              }
          }
      }
      query contacts {
          uiapi {
              query {
                  Contact {
                      edges {
                          node {
                              Id
                              Name {
                                  value
                              }
                          }
                      }
                  }
              }
          }"
  "operationName": "contacts"
}
```

This request includes argument values for variables defined in the query.

```json
{
    "query": "query accountById($id: ID) {
        uiapi {
            query {
                Account(where: {
                    Id: { eq: $id }
                }) {
                      edges {
                          node {
                              Id
                              Name {
                                  value
                              }
                          }
                      }
                  }
              }
          }",
    "variables": {
        "id": "001xx000003GYQxAA0"
    }
}
```

### POST Request Examples

If you're making a request via curl or HTTP, send the query with your API access token in a JSON string.

```bash
curl  --location --request POST 'https://lng-dev-ed.my.salesforce.com/services/data/v69.0/graphql' \
-H 'Authorization: Bearer YourAccessToken' \
-H 'Content-Type: application/json' \
-d '{ "query": "query accounts { uiapi { query { Account { edges { node { Id \n Name { value } } } } } } }" }'
```

You can also use a JSON tool like [JQ](https://stedolan.github.io/jq/) to help transform or format your output.

```bash
curl  --location --request POST 'https://lng-dev-ed.my.salesforce.com/services/data/v69.0/graphql' \
-H 'Authorization: Bearer YourAccessToken' \
-H 'Content-Type: application/json' \
-d '{ "query": "query accounts { uiapi { query { Account { edges { node { Id \n Name { value } } } } } } }" }' \
| jq .
```

To make a request via a client like [Altair or Postman](https://developer.salesforce.com/docs/platform/graphql/guide/get-started.md), pass in the query directly.

```
query AllAccounts {
    uiapi {
        query {
            Account {
                edges {
                    node {
                        Id
                        Name { value }
                    }
                }
            }
        }
    }
}
```

## GET Requests

To execute a read-only query, make a GET request instead of a POST request. A GET request doesn't have a request body. Instead, URL-encode the JSON request object and pass it in the `queryInput` query parameter. Get requests are supported in API v69.0 and later.

Mutations aren't supported in GET requests. To execute a mutation, use a POST request.

For example, this request object contains a query and a variable.

```json
{
  "query": "query accountById($id: ID) { uiapi { query { Account(where: { Id: { eq: $id } }) { edges { node { Id Name { value } } } } } } }",
  "variables": {
    "id": "001xx000003GYQxAA0"
  }
}
```

Here's the same request object, URL-encoded and passed in the `queryInput` parameter.

```http
GET /services/data/v69.0/graphql?queryInput=%7B%22query%22%3A%22query%20accountById(%24id%3A%20ID)%20%7B%20uiapi%20%7B%20query%20%7B%20Account(where%3A%20%7B%20Id%3A%20%7B%20eq%3A%20%24id%20%7D%20%7D)%20%7B%20edges%20%7B%20node%20%7B%20Id%20Name%20%7B%20value%20%7D%20%7D%20%7D%20%7D%20%7D%20%7D%20%7D%22%2C%22variables%22%3A%7B%22id%22%3A%22001xx000003GYQxAA0%22%7D%7D
```

### GET Request Examples

To send a read-only query in a GET request via curl, use the `-G` option with `--data-urlencode`. curl URL-encodes the request object and appends it to the URL as the `queryInput` parameter.

```bash
curl -G 'https://lng-dev-ed.my.salesforce.com/services/data/v69.0/graphql' \
-H 'Authorization: Bearer YourAccessToken' \
--data-urlencode 'queryInput={ "query": "query accounts { uiapi { query { Account { edges { node { Id Name { value } } } } } } }" }'
```

## Response

The response for both POST and GET has a `data` section, an `errors` section, and an `extensions` section. The `data` section contains the response to the request query. The `errors` [section](https://developer.salesforce.com/docs/platform/graphql/references/graphql?meta=type%3AGraphQLErrorRepresentation) includes errors that occur during the execution of the request. The `extensions` section includes extensions returned by the request.

```http
{
  "data": { ... },
  "errors": [ ... ],
  "extensions": { ... }
}
```

### Response Examples

If the request is successful, you receive a JSON blob like this.

```json
{
  "data": {
    "uiapi": {
      "query": {
        "Account": {
          "edges": [
            {
              "node": {
                "Id": "0011a000005slmbAAA",
                "Name": {
                  "value": "GenePoint"
                }
              }
            },
            {
              "node": {
                "Id": "0011a000005slmcAAA",
                "Name": {
                  "value": "United Oil &amp; Gas, UK"
                }
              }
            },
            {
              "node": {
                "Id": "0011a000005slmeAAA",
                "Name": {
                  "value": "Edge Communications"
                }
              }
            }
          ]
        }
      }
    }
  },
  "errors": [],
  "extensions": {}
}
```

If the request fails, you receive a JSON blob like this.

```json
{
  "data": {},
  "errors": [
    {
      "extensions": {
        "ErrorType": "ValidationError"
      },
      "locations": [
        {
          "column": 7,
          "line": 4
        }
      ],
      "message": "Validation error of type FieldUndefined: Field &#39;Accounts&#39; in type &#39;RecordQuery&#39; is undefined @ &#39;uiapi/query/Accounts&#39;",
      "paths": []
    }
  ],
  "extensions": {}
}
```

## See Also

[Status Codes and Error Responses](https://developer.salesforce.com/docs/platform/graphql/guide/query/query-status.md)
