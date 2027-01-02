---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3abde292294368e67d9e2b87268541d6a33eb0c3a4be8a10735061e2ea732f6
title: Children and Parent Relationships
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/graphql/reference-graphql-relationships.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-relationships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28bdc3a163ed7c8b29b5ed6f5528875ae9b3f3d7854f2f9b2dc3d856782f474d
products:
  - Salesforce Platform
---
# Children and Parent Relationships

You can specify a parent or child relationship in your query for the GraphQL wire adapter.

## Children Relationships

Objects can have children relationships to the same object. For example, a parent account can have a child account. Some objects also have children relationships to other objects. For example, accounts have child relationships to assets, cases, and contacts among other objects.

To query a child relationship, pass in the child relationship name and fields to the parent `node`. The GraphQL wire adapter only supports one level of child relationships. For example, you can request contacts on an account record, but not any child relationships of those contacts.

The child relationships records in the response are paginated and include [cursor and pagination information](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-pagination.md).

To create a query with children relationships, use the [`query` parameter of the GraphQL wire adapter](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql.md).

```javascript
query operationName {
  uiapi {
    query {
      Account (where: { Name: { eq: "United Oil" }}) {
        edges {
          node {
            Id
            Name {
              value
            }
            Contacts ( first: 5 ) {
              edges {
                node {
                  Name { value }
                }
              }
              totalCount
              pageInfo {
                hasNextPage
              }
            }
          }
        }
      }
    }
  }
}
```

The response looks like this.

```nolang
{
  "data": {
    "uiapi": {
      "query": {
        "Account": {
          "edges": [
            {
              "node": {
                "Id": "001RM000005Zcl6YAC",
                "Name": {
                  "value": "United Oil"
                },
                "Contacts": {
                  "edges": [
                    {
                      "node": {
                        "Name": {
                          "value": "Pat Stumuller"
                        }
                      }
                    },
                    {
                      "node": {
                        "Name": {
                          "value": "Stella Pavlova"
                        }
                      }
                    },
                    {
                      "node": {
                        "Name": {
                          "value": "Lauren Boyle"
                        }
                      }
                    },
                    {
                      "node": {
                        "Name": {
                          "value": "Jane Grey"
                        }
                      }
                    },
                    {
                      "node": {
                        "Name": {
                          "value": "Arthur Song"
                        }
                      }
                    }
                  ],
                  "totalCount": 11,
                  "pageInfo": {
                    "hasNextPage": true
                  }
                }
              }
            }
          ]
        }
      }
    }
  },
  "errors": []
}
```

## Parent Relationships

To query a parent relationship, pass in the parent relationship name and fields to the child `node`. The GraphQL wire adapter returns one level of parent relationship. Unlike child relationships, you can request multiple levels of parent relationships. For example, request the name of the account owner associated with an opportunity.

To create a query with parent relationships, use the [`query` parameter of the GraphQL wire adapter](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql.md).

```nolang
query operationName {
  uiapi {
    query {
      Opportunity {
        edges {
          node {
            Id
            Name {
              value
            }
            Account {
              Name {
                value
              }
            }
          }
        }
      }
    }
  }
}
```

The response looks like this.

```nolang
{
  "data": {
    "uiapi": {
      "query": {
        "Opportunity": {
          "edges": [
            {
              "node": {
                "Name": {
                  "value": "Edge SLA"
                },
                "Account": {
                  "Name": {
                    "value": "Edge Communications"
                  }
                }
              }
            },
            {
              "node": {
                "Name": {
                  "value": "Edge Emergency Generator"
                },
                "Account": {
                  "Name": {
                    "value": "Edge Communications"
                  }
                }
              }
            },
            {
              "node": {
                "Name": {
                  "value": "Edge Emergency Generator"
                },
                "Account": {
                  "Name": {
                    "value": "Edge Communications"
                  }
                }
              }
            },
            {
              "node": {
                "Name": {
                  "value": "Edge Installation"
                },
                "Account": {
                  "Name": {
                    "value": "Edge Communications"
                  }
                }
              }
            },
            {
              "node": {
                "Name": {
                  "value": "Burlington Textiles Weaving Plant Generator"
                },
                "Account": {
                  "Name": {
                    "value": "Burlington Textiles Corp of America"
                  }
                }
              }
            }
          ]
        }
      }
    }
  },
  "errors": []
}
```

## Polymorphic Relationships

Some relationships fields, like `Account.OwnerId`, are [polymorphic fields](https://developer.salesforce.com/docs/platform/graphql/guide/filter-parent.html). To create a query with polymorphic relationships, use the [`query` parameter of the GraphQL wire adapter](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql.md) and annotate the object using the `polymorphicParentRelationship` field.

In this example, the `OwnerId` polymorphic field is mapped to the User object.

```nolang
query AccountCasesDetail {
  uiapi {
      query {
          Account(where: { Name: { like: "Acme%" } }) {
              edges {
                  node {
                      Id
                      Name {
                          value
                          displayValue
                      }
                      Cases(
                          where: { IsClosed: { ne: true } }
                          orderBy: { LastModifiedDate: { order: ASC } }
                      ) {
                          edges {
                              node {
                                  Id
                                  Subject {
                                      value
                                      displayValue
                                  }
                                  Owner  {
                                      ... on User {
                                          Name {
                                              value
                                          }
                                      }
                                  }
                                  CreatedDate {
                                      displayValue
                                  }
                                  Id
                                  IsEscalated {
                                      value
                                  }
                              }
                          }
                      }
                  }
              }
          }
      }
  }
}
```

The response looks like this.

```nolang
{
  "data": {
    "uiapi": {
      "query": {
        "Account": {
          "edges": [
            {
              "node": {
                "Name": {
                  "value": "Acme Corp.",
                  "displayValue": null
                },
                "Cases": {
                  "edges": [
                    {
                      "node": {
                        "Subject": {
                          "value": "Starting generator after electrical failure"
                        },
                        "Owner": {
                          "Name": {
                            "value": "Amy Taylor"
                          }
                        },
                        "CreatedDate": {
                          "displayValue": "10/28/2022, 3:44 PM"
                        },
                        "IsEscalated": {
                          "value": false
                        }
                      }
                    },
                    {
                      "node": {
                        "Subject": {
                          "value": "Cannot start generator after electrical failure"
                        },
                        "Owner": {
                          "Name": {
                            "value": "John Kingsley"
                          }
                        },
                        "CreatedDate": {
                          "displayValue": "10/28/2022, 3:44 PM"
                        },
                        "IsEscalated": {
                          "value": false
                        }
                      }
                    },
                  ]
                }
              }
            }
          ]
        }
      }
    }
  },
  "errors": []
}
```

**tip:** For more information, see [Use GraphQL API with Lightning Web Components](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc.html).

**See Also**

- [_GraphQL API Developer Guide_: Paginate Results](https://developer.salesforce.com/docs/platform/graphql/guide/paginate.html)
