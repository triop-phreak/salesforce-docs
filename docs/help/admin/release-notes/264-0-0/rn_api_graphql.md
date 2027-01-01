---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66b58f66f2699475cd1fa3eabfe901d19469960f8a6b5536277b11f0bcfb2f33
title: GraphQL API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_graphql.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_graphql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65931b971db25676b5f56c29806eb4eead9d303a634df551fce1699c80fbf07f
description: See what’s new with GraphQL API.
products:
  - Cross Cloud
release: "264"
---
# GraphQL API

See what’s new with GraphQL API.

Block unauthenticated guest user access to GraphQL API for your org

**When**: This feature is available on a rolling basis, starting in late October 2026.

Guest user access is blocked by default in new orgs. For existing orgs with guest user GraphQL access since May 2026, guest user access is allowed so that there aren’t any changes to current behavior. This feature is rolling out gradually. After the feature is available for your org, admins can change guest user access to GraphQL API from Setup. In the Quick Find box, enter **UI API Access Controls** and select it, and then update guest user access. Until the feature is available for your org, the setting doesn’t affect guest user access to GraphQL API.

In orgs with guest user access blocked, guest users can’t access the GraphQL API endpoint and receive an error when making requests. In orgs without guest user access blocked, GraphQL API honors the same object-level and field-level permissions that guest users have in the org.

Get lookup values

The `lookupValues` field provides lookup search for Salesforce lookup and relationship fields. This feature supports type-ahead search, most recently used (mru) lookups, and full search capabilities.

This schema is for `lookupValues`.

```
type UIAPI {
   lookupValues(
      objectApiName: String!
      fieldApiName: String!
      q: String
      searchType: LookupSearchType
      targetApiName: String
      sourceRecord: RecordSnapshotInput
   ): [LookupValues!]
}
```

This example gets the most recently used account record lookup values for the opportunity object.

```
{
  uiapi {
    lookupValues(
      objectApiName: "Opportunity"
      fieldApiName: "AccountId"
      searchType: RECENT
    ) {
      targetApiName
      records {
        edges {
          node {
            Record {
              Id
              DisplayValue
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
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
      "lookupValues": [
        {
          "targetApiName": "Account",
          "records": {
            "edges": [
              {
                "node": {
                  "Record": {
                    "Id": "001LT00000DzUzQYAV",
                    "DisplayValue": "fong",
                    "ApiName": "Account"
                  }
                }
              },
              {
                "node": {
                  "Record": {
                    "Id": "001LT00000DzUzOYAV",
                    "DisplayValue": "Acme12",
                    "ApiName": "Account"
                  }
                }
              }
            ],
            "pageInfo": {
              "hasNextPage": false,
              "endCursor": "djE6MTE="
            }
          }
        }
      ]
    }
  },
  "errors": [],
  "extensions": {}
}
```

Get record create default values

The `recordCreateDefaults` field provides the default field values for a new record of a given object type. The response includes the pre-populated field values that a user sees when opening a blank record create form in the Salesforce user interface. If you need object info or layout structure, you can chain separate calls to `objectInfos` and `recordLayouts` to get everything you need to render a pre-populated create form.

This schema is for `recordCreateDefaults`.

```
type UIAPI {
   recordCreateDefaults(
      objectApiName: String!
      recordTypeIds: [ID!]
      formFactor = "LARGE: FormFactor
      mode = "LAYOUT": CreateDefaultsMode
      configs: [CreateDefaultsConfig!]
      optionalFields: [String!]
      first: Int
      after: String
   ): CreateDefaultsConnection
}

input CreateDefaultsConfig {
   recordTypeId: ID!
   formFactor = "LARGE": FormFactor
}
```

This example gets the default field values for creating a new account record. Use `rawValue` for scalar fields. Use a single fragment for reference fields.

```
{
  uiapi {
    recordCreateDefaults(objectApiName: "Account") {
      edges {
        node {
          recordTypeId
          formFactor
          fields {
            apiName
            rawValue
            value {
              __typename
              ... on FieldDefaultReferenceValue {
                id
                displayValue
                objectApiName
              }
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
}
```

The partial response looks like this.

```
{
  "edges": [
    {
      "node": {
        "recordTypeId": "012000000000000AAA",
        "formFactor": "LARGE",
        "fields": [
          {
            "apiName": "OwnerId",
            "rawValue": "005xx000001X7oXAAS",
            "value": { "__typename": "IDValue" }
          },
          {
            "apiName": "Owner",
            "rawValue": null,
            "value": {
              "__typename": "FieldDefaultReferenceValue",
              "id": "005xx000001X7oXAAS",
              "displayValue": "Admin User",
              "objectApiName": "User"
            }
          },
          {
            "apiName": "Name",
            "rawValue": null,
            "value": { "__typename": "StringValue" }
          },
          {
            "apiName": "Industry",
            "rawValue": null,
            "value": { "__typename": "PicklistValue" }
          }
        ]
      }
    }
  ]
}
```

#### See Also

- [_GraphQL API Developer Guide_](https://developer.salesforce.com/docs/platform/graphql/guide/)