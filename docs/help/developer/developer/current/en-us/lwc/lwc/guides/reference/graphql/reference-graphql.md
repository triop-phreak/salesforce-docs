---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8eca3c0466c80b52cbd0f33ccedb6c1acb5ad9954bcfe96bb79c1380c082ea0e
title: graphql
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/graphql/reference-graphql.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 521f7eace60d53b7c85dad8a38e42b9159dcfec564622e2aa5477cc8e0f8ff4a
products:
  - Salesforce Platform
---
# `graphql`

Import `graphql` from `lightning/uiGraphQLApi`. This module supports Mobile Offline use cases, but it doesn’t support newer features, such as optional fields and dynamic query construction.

**note:** `lightning/graphql` supersedes the `lightning/uiGraphQLApi` module. We recommend that you use `lightning/graphql` where possible. For more information, see [GraphQL API Wire Adapter Comparison](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-intro.md).

The GraphQL wire adapter manages your data using Lightning Data Service (LDS). You don’t need different wire adapters for each query defined in the GraphQL schema, unlike the other wire adapters. Instead, LDS provides a single wire adapter that accepts a GraphQL query document and a variables map.

The GraphQL wire adapter uses the [Salesforce GraphQL API schema](https://developer.salesforce.com/docs/platform/graphql/guide/), which enables you to use UI API enabled objects with the object-level security and field-level security of the current user. UI API supports the [GraphQL Cursor Connections Specification](https://relay.dev/graphql/connections.htm) for pagination.

To explore the GraphQL API schema, we recommend reviewing the schema documentation via introspection using the [Altair GraphQL client](https://developer.salesforce.com/docs/platform/graphql/guide/get-started-graphql.html). The client provides a query editor that includes field auto-completion, enabling you to add fields easily for a given type on any Salesforce object. We recommend that you use this client to help you build your queries quickly and accurately.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { gql, graphql } from "lightning/uiGraphQLApi";

export default class MyGQLQuery extends LightningElement {
  @wire(graphql, {
    query: gql`
      query AccountInfo {
        uiapi {
          query {
            Account(where: { Name: { like: "Account1" } }) {
              edges {
                node {
                  Name {
                    value
                    displayValue
                  }
                }
              }
            }
          }
        }
      }
    }`,
  })
  propertyOrFunction;
}
```

## GraphQL API Resource

```html
POST /graphql
```

The GraphQL wire adapter uses this [GraphQL API resource](https://developer.salesforce.com/docs/platform/graphql/references/graphql?meta=Graphql).

## Parameters

- `query`—(Required) Parsed GraphQL query. Parse the query using the `gql` JavaScript template literal function. `gql` parses the GraphQL query into a format that the wire adapter can use. `gql` isn’t reactive.
- `variables`—A key-value pair of dynamic values for the `gql` query. Use `variables` with a getter function so the wire adapter can react to changes.

  **note:** The value passed to variables must be a map that includes a value for every variable on the query that does not specify a default value.

- `operationName`—The name of the operation you want to perform in the query. Use `operationName` to select the operation to run if your GraphQL query defines more than one operation. We recommend labeling your queries with `query operationName` instead of using the shorthand syntax `query` for improved server-side debugging to identify different GraphQL requests. For example, `query bigAccounts` or `query serviceReports`.

## Returns

- `data`—[GraphQL API response](https://developer.salesforce.com/docs/platform/graphql/guide/query-record-objects.html)
- `errors`—[GraphQL API errors](https://developer.salesforce.com/docs/platform/graphql/references/graphql?meta=type%3AGraphQLErrorRepresentation)

**note:** To maintain compatibility with the [GraphQL response specification](https://graphql.org/learn/serving-over-http/#response), the GraphQL wire adapter uses `errors` instead of `error`, unlike other LWC wire adapters.

## Usage

To start using the wire adapter, import an identifier and provide a configuration for the properties on your component. Pass in your query using the `gql` function.

```javascript
// simpleAccounts.js
import { LightningElement, wire } from "lwc";
import { gql, graphql } from "lightning/uiGraphQLApi";

export default class SimpleGQL extends LightningElement {
  results;
  errors;

  @wire(graphql, {
    query: gql`
      query AccountWithName {
        uiapi {
          query {
            Account(first: 10) {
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
    `,
  })
  graphqlQueryResult({ data, errors }) {
    if (data) {
      this.results = data.uiapi.query.Account.edges.map((edge) => edge.node);
    }
    this.errors = errors;
  }
}
```

This HTML template displays the first 10 account names returned by the query.


```html
<!-- simpleAccounts.html -->
<template>
  <div class="slds-var-m-horizontal_medium">
    <template lwc:if={results}>
      <template for:each={results} for:item="account">
        <div key={account.Id}>
          <lightning-card icon-name="standard:account">
            <h1 slot="title">{account.Name.value}</h1>
          </lightning-card>
        </div>
      </template>
    </template>
  </div>
</template>
```

To add reactivity, pass in your values to the `variables` parameter and create a getter for the return value.

The getter function enables the GraphQL wire adapter to be reactive to changes in `minAmount`.

The example declares the `Currency` type for the `$minAmount` variable. `Currency` refers to types in the [Salesforce GraphQL API schema](https://developer.salesforce.com/docs/platform/graphql/guide/). A `Currency` type is a raw value, for example, `1000`. In this case, you can’t pass in a value with formatting, like `1,000`. When a user selects a different amount, the `handleMinAmountChange` event handler updates the query.

```javascript
// accountsMinAmount.js
import { LightningElement, wire } from "lwc";
import { gql, graphql } from "lightning/uiGraphQLApi";

export default class AccountsGQL extends LightningElement {
  records;
  errors;

  minAmount = "50000000";

  minAmounts = [
    { label: "All", value: "0" },
    { label: "$5,000,000", value: "5000000" },
    { label: "$50,000,000", value: "50000000" },
    { label: "$500,000,000", value: "500000000" },
  ];

  @wire(graphql, {
    query: gql`
      query bigAccounts($minAmount: Currency) {
        uiapi {
          query {
            Account(where: { AnnualRevenue: { gte: $minAmount } }) {
              edges {
                node {
                  Id
                  Name {
                    value
                  }
                  AnnualRevenue {
                    displayValue
                  }
                }
              }
            }
          }
        }
      }
    }`,
    // Use a getter function (see get variables() below)
    // to make the variables reactive.
    variables: "$variables",

    // The operation name is optional
    // since the GraphQL query defines a single operation only.
    operationName: "bigAccounts",
  })
  graphqlQueryResult({ data, errors }) {
    if (data) {
      this.records = data.uiapi.query.Account.edges.map((edge) => edge.node);
    }
    this.errors = errors;
  }

  get variables() {
    return {
      minAmount: this.minAmount,
    };
  }

  handleMinAmountChange(event) {
    this.minAmount = event.detail.value;
  }
}
```

This HTML template enables you to select a minimum amount and displays the queried accounts.


```html
<!-- accountsMinAmount.html -->
<template>
  <div class="slds-var-m-horizontal_medium">
    <lightning-combobox
      name="minAmount"
      label="Amount"
      value={minAmount}
      placeholder="Select a minimum amount"
      options={minAmounts}
      onchange={handleMinAmountChange}
    >
    </lightning-combobox>

    <template lwc:if={records}>
      <template for:each={records} for:item="account">
        <div class="card-spacer" key={account.Id}>
          <lightning-card icon-name="standard:account">
            <h1 slot="title">{account.Name.value}</h1>
            {account.AnnualRevenue.displayValue}
          </lightning-card>
        </div>
      </template>
    </template>
  </div>
</template>
```

Many Salesforce fields map to a raw value and an object with `value`, `displayValue`, and `format` fields. We recommend that you review the schema documentation using the [Altair GraphQL client](https://developer.salesforce.com/docs/platform/graphql/guide/get-started-graphql.html).

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has many GraphQL API examples. Look for components that start with `graphql`, such as [graphqlContacts](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/graphqlContacts).

## Known Limitations

The `lightning/uiGraphQLApi` module doesn’t currently support these use cases. We recommend that you use the [`lightning/graphql` module](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-wire.md) instead.

- Dynamic construction of GraphQL queries at runtime, such as referencing a fragment from another component
- String interpolation constructs using `${}`
- Using variables in [directives](https://graphql.org/learn/queries/#directives) such as `@skip` and `@include`

**note:** GraphQL API features can take several releases to be available in the wire adapter. See [GraphQL Wire Adapter Limitations](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-limitations.html).

If your GraphQL query fails prefetch in the Salesforce mobile app, Salesforce Field Service, or Mobile Offline, you must continue to use metaschema directives in your GraphQL query for referential integrity and priming functionality. See _Known Issue_: [GraphQL query fails prefetch with an "Unknown Field" warning](https://issues.salesforce.com/issue/a028c00000xGGwE/graphql-query-fails-prefetch-with-an-unknown-field-warning).

Additionally, the usage of fragments on custom objects and custom fields has known limitations. Currently, referential integrity breaks if the custom object or field gets renamed. Since a GraphQL query that uses fragments can be composed without the fragments, you can query the same data by replacing the fragments.

Let’s look at a query that contains a fragment. To maintain referential integrity, remove the fragment from the query.

```
query fragment {
  uiapi {
    query {
      warehouse__c {
        edges {
          node {
            ...CustomFragment
          }
        }
      }
    }
  }
}

fragment CustomFragment on warehouse__c {
  Id
  Name {
    value
  }
}
```

To use the query without a fragment, remove and replace the fragment like this.

```
query fragment {
  uiapi {
    query {
      warehouse__c {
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

**note:** Some fields are not filterable using the `where` filter. To find out if a field is supported for filtering, see the [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm). For example, the [NewValue and OldValue fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casehistory.htm) on the CaseHistory object don’t include "Filter" in the **Properties** section and aren’t supported for filtering. If you attempt to pass in an unsupported field to the `where` filter, you get a "Field 'FieldName' in type 'ObjectName' is undefined" error.

**See Also**

- [_GraphQL API Developer Guide_: Use GraphQL API with Lightning Web Components](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc.html)
- [_Mobile and Offline Developer Guide_: Use Salesforce Features While Offline](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use.htm)
