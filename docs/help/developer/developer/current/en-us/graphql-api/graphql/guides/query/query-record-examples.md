---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc473bf35ff2fcb27965b4e3501e9279b6995cfdbfd6acc2b9a6640beab1cf16
title: Query Objects Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/query/query-record-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/query-record-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7fc56f5463bbf5529b11101f5d795049fa38f7c7eea796d4b43f66a8840849a
products:
  - Salesforce Platform
---
# Query Objects Examples

| AVAILABLE API VERSION                            |
| ------------------------------------------------ |
| API v56.0 and later                              |
| Optional fields available in API v65.0 and later |

Use queries to load record data from Salesforce objects. Only [objects supported by UI API](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm) are available for querying.

## Query an Object

To query an object, request a field with the same name under [the `RecordQuery` type](https://developer.salesforce.com/docs/platform/graphql/guide/query-record-objects.md). This example queries accounts with their IDs and names.

```
query accounts {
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
}
```

The query returns only objects and fields that the user has access to.

```
{
  "data": {
    "uiapi": {
      "query": {
        "Account": {
          "edges": [
            {
              "node": {
                "Id": "0015f000007wCAWAA2",
                "Name": {
                  "value": "Enfield Tennis Academy"
                }
              }
            },
            {
              "node": {
                "Id": "0015f000007vRRVAA2",
                "Name": {
                  "value": "Ennet House"
                }
              }
            }
          ]
        }
      }
    }
  }
}
```

### Query an Object With Optional fields

This example queries users with their IDs and employee numbers. The employee number field is marked as optional.

```
query optional {
  uiapi {
    query {
      User {
        edges {
          node {
            Id
            EmployeeNumber @optional {
              value
            }
          }
        }
      }
    }
  }
}
```

If the user executing the query has access to the employee number field, the query returns all the data as expected. If the user executing the query doesn’t have access to the employee number field, the query succeeds and returns the `Id` field but not the `EmployeeNumber` field or any subfields of `EmployeeNumber`.

## Query Multiple Objects

You can query multiple objects in one call.

```
uiapi {
    query {
        Account { ... }
        Case { ... }
        Contact { ... }
        Opportunity { ... }
    }
}
```

Send your query in a separate call if the query depends on a field or value from an earlier query. Alternatively, work with semi-joins or auto-joins to query parent and child relationships.

This example queries accounts and cases. The second query includes a semi-join using the reference field `AccountId`, which filters cases whose account parent records match the given Name pattern and Industry field value.

```
query AccountsAndCases {
  uiapi {
    query {
      Account {
        edges {
          node {
            Name { value }
            Industry { value }
          }
        }
      }
      Case(where: { AccountId: { inq: { Account: {
        and: [
          { Name: { like: "United%" } },
          { Industry: { eq: "Energy" } }
        ]},
          ApiName:"Id" } } }) {
        edges {
          node {
            AccountId { value }
            Priority { value }
            Subject { value }
          }
        }
      }
    }
  }
}
```

The query returns the first 10 results of each query.

```
{
  "data": {
    "uiapi": {
      "query": {
        "Account": {
          "edges": [
            {
              "node": {
                "Name": {
                  "value": "GenePoint"
                },
                "Industry": {
                  "value": "Biotechnology"
                }
              }
            },
            {
              "node": {
                "Name": {
                  "value": "United Oil &amp; Gas, UK"
                },
                "Industry": {
                  "value": "Energy"
                }
              }
            },
            {
              "node": {
                "Name": {
                  "value": "Edge Communications"
                },
                "Industry": {
                  "value": "Electronics"
                }
              }
            },
            {
              "node": {
                "Name": {
                  "value": "United Oil &amp; Gas Corp"
                },
                "Industry": {
                  "value": "Energy"
                }
              }
            } // 6 more results
          ]
        },
        "Case": {
          "edges": [
            {
              "node": {
                "AccountId": {
                  "value": "0011a000005slmlAAA"
                },
                "Priority": {
                  "value": "High"
                },
                "Subject": {
                  "value": "Performance inadequate for second consecutive week"
                }
              }
            },
            {
              "node": {
                "AccountId": {
                  "value": "0011a000005slmlAAA"
                },
                "Priority": {
                  "value": "High"
                },
                "Subject": {
                  "value": "Seeking guidance on electrical wiring installation for GC5060"
                }
              }
            },
            {
              "node": {
                "AccountId": {
                  "value": "0011a000005slmcAAA"
                },
                "Priority": {
                  "value": "Medium"
                },
                "Subject": {
                  "value": "Mechanical maintenance guidelines for generator misleading"
                }
              }
            },
            {
              "node": {
                "AccountId": {
                  "value": "0011a000005slmlAAA"
                },
                "Priority": {
                  "value": "High"
                },
                "Subject": {
                  "value": "Design issue with mechanical rotor"
                }
              }
            } // 6 more results
          ]
        }
      }
    }
  },
  "errors": []
}
```

The first query returns accounts with the Name and Industry fields, similar to this SOQL statement.

```
SELECT Name, Industry FROM Account
```

The second query is similar to this SOQL statement.

```
SELECT AccountId, Priority, Subject
FROM Case
WHERE AccountId
IN (
    SELECT Id
    FROM Account
    WHERE Name LIKE 'United%' and
    Industry = 'Energy'
    )
```

**note:** Multiple query execution where a query requires field or value dependencies on another query within the same execution isn’t supported.
