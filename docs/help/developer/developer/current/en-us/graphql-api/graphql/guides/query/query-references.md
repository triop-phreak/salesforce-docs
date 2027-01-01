---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 710c5390c46f643c664990d51937e5a7e0bd54c6a4b319c44daf456c06870801
title: Chain Queries by Using Field References
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/query/query-references.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/query-references.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6645f39d00af04cf3cb5a3848d1d8baf70d4b84f11e5be8695d6053fe4e855d5
products:
  - Salesforce Platform
---
# Chain Queries by Using Field References

| AVAILABLE API VERSION |
| --------------------- |
| API v67.0 and later   |

Create a query that uses field references from a previous query. You can chain multiple operations that depend on a previous query’s results in the same transaction. You can reference any field, including fields in result lists, from a previous query. Chained queries can reference any supported objects, including objects that don’t have parent and child relationships.

## Chain Operations with Multiple Field Reference Patterns

There are multiple ways to reference fields, including fields in lists, in chained queries. Assuming `ref` is the name or alias of a previous query from the same request, supported field reference patterns are:

- `@{ref.FieldName}` - First-level field reference
- `@{ref.FieldName.value}` - First-level field value reference
- `@{ref.edges[*].node.FieldName}` - Field reference in a list
- `@{ref.edges[*].node.FieldName.value}` - Field value reference in a list
- `@{ref.edges[ListItemNumber].node.FieldName}` - Field reference with a specific list item number, starting with 0
- `@{ref.edges[ListItemNumber].node.FieldName.value}` - Field value reference with a specific list item number, starting with 0

**note:** When chaining operations, place an operation after the operation it references. If you order an operation that references another operation first, the request fails because the operation can’t find the referenced operation.

## Example: Get Accounts Owned by a User

This example chains the query of the current user to the query of all the accounts the user owns. The first query [gets the current user](https://developer.salesforce.com/docs/platform/graphql/guide/query-current-user-record.md). The second query gets the accounts owned by the current user by referencing the current user’s ID with `@{currentUser.Id}`.

```
query queries {
  uiapi {
    currentUser {
      Id
      Name { value }
      Username { value }
    }
    query {
      allAccounts: Account(
        where: { OwnerId: { eq: "@{currentUser.Id}" } }
      ) {
        edges {
          node {
            Id
            Name { value }
            Description { value }
            Owner {
              Id
              Name { value }
            }
          }
        }
      }
    }
  }
}
```

The response looks like this.

```
{
  "data": {
    "uiapi": {
      "currentUser": {
        "Id": "005LT00000472u1YAA",
        "Name": {
          "value": "Your Name Here"
        },
        "Username": {
          "value": "yournamehere@yourorg.com"
        }
      },
      "query": {
        "allAccounts": {
          "edges": [
            {
              "node": {
                "Id": "001LT00000DzUzNYAV",
                "Name": {
                  "value": "Global Media"
                },
                "Description": {
                  "value": "GBM is the worldwide leader in technology news and information."
                },
                "Owner": {
                  "Id": "005LT00000472u1YAA",
                  "Name": {
                    "value": "Your Name Here"
                  }
                }
              }
            },
            {
              "node": {
                "Id": "001LT00000DzUzPYAV",
                "Name": {
                  "value": "Second Account"
                },
                "Description": {
                  "value": "Second account description."
                },
                "Owner": {
                  "Id": "005LT00000472u1YAA",
                  "Name": {
                    "value": "Your Name Here"
                  }
                }
              }
            },
            {
              "node": {
                "Id": "001LT00000DzUzSYAV",
                "Name": {
                  "value": "Third Account"
                },
                "Description": {
                  "value": null
                },
                "Owner": {
                  "Id": "005LT00000472u1YAA",
                  "Name": {
                    "value": "Your Name Here"
                  }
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

## Example: Get Accounts Owned by a List of Users

This example chains the query of a list of users to the query of the accounts that the users own. The first query gets a subset of users in a list. The second query gets the accounts by referencing the owners’ IDs with `@{User.edges[*].node.Id}`.

It’s possible to rewrite this example as a single query. For illustrative purposes, the example shows how to reference a field in a result list of a previous query.

```
query queries {
  uiapi {
    query {
      User(
        where: { LastName: { like: "User%" } }
      ) {
        edges {
          node {
            Id
            FirstName { value }
            LastName { value }
            Email { value }
          }
        }
      }
      Account(
        where: { OwnerId: { in: ["@{User.edges[*].node.Id}"] } }
      ) {
        edges {
          node {
            Id
            Name { value }
            Description { value }
            Owner {
              Id
              Name { value }
            }
          }
        }
      }
    }
  }
}
```

The response looks like this.

```
{
  "data": {
    "uiapi": {
      "query": {
        "User": {
          "edges": [
            {
              "node": {
                "Id": "005LT00000472vhYAA",
                "FirstName": {
                  "value": "Your Name"
                },
                "LastName": {
                  "value": "User"
                },
                "Email": {
                  "value": "yournameuser@yourorg.com"
                }
              }
            },
            {
              "node": {
                "Id": "005LT00000472viYAA",
                "FirstName": {
                  "value": "Another Name"
                },
                "LastName": {
                  "value": "User"
                },
                "Email": {
                  "value": "anothernameuser@yourorg.com"
                }
              }
            },
            {
              "node": {
                "Id": "005LT00000472vjYAA",
                "FirstName": {
                  "value": "Third Name"
                },
                "LastName": {
                  "value": "User"
                },
                "Email": {
                  "value": "thirdnameuser@yourorg.com"
                }
              }
            }
          ]
        },
        "Account": {
          "edges": [
            {
              "node": {
                "Id": "001LT000011naPRYAY",
                "Name": {
                  "value": "Account1"
                },
                "Description": {
                  "value": null
                },
                "Owner": {
                  "Id": "005LT00000472vhYAA",
                  "Name": {
                    "value": "Your Name User"
                  }
                }
              }
            },
            {
              "node": {
                "Id": "001LT00000DzUzOYAV",
                "Name": {
                  "value": "Account2"
                },
                "Description": {
                  "value": "Account2 description."
                },
                "Owner": {
                  "Id": "005LT00000472viYAA",
                  "Name": {
                    "value": "Another Name User"
                  }
                }
              }
            },
            {
              "node": {
                "Id": "001LT00000DzUzQYAV",
                "Name": {
                  "value": "Account3"
                },
                "Description": {
                  "value": "Account3 description."
                },
                "Owner": {
                  "Id": "005LT00000472vjYAA",
                  "Name": {
                    "value": "Third Name User"
                  }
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
