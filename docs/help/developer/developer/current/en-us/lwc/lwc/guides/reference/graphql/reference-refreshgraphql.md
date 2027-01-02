---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 361bb7b7656fbfbecd0521b494ee5f104814705643a7f67d086cc03b486ec867
title: refreshGraphQL(result) (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/graphql/reference-refreshgraphql.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-refreshgraphql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3946d875a463a0934ae362691f06e2f812b38fcc55819772af1f5d1d4ec56b1d
products:
  - Salesforce Platform
---
# `refreshGraphQL(result)` (Deprecated)

**note:** The `lightning/uiGraphQLApi` module is deprecated. Use the [`lightning/graphql` module](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-graphql-module.md) instead. The deprecated module continues to work. However, newer features, such as optional fields and dynamic query construction, require the `lightning/graphql` module.

Triggers a query to re-run. This function updates the data provisioned by the GraphQL wire adapter imperatively.

`refreshGraphql()` enables you to control when you want the query to re-run, such as in response to a button click or via JavaScript. Call this function to send a GraphQL query request again to the server and update the client-side stored result set.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { gql, graphql, refreshGraphQL } from "lightning/uiGraphQLApi";

export default class MyGQLQuery extends LightningElement {
  @wire(graphql, {
    query: gql`
            query [your_graphql_query]`,
  })
  graphqlQueryResult(result) {
    this.graphqlData = result; // Store the result so refreshGraphql() can refresh it later
  }

  // Trigger this function via a refresh button on the UI, or via javascript
  @api
  async refresh() {
    return refreshGraphQL(this.graphqlData);
  }
}
```

See the [GraphQL query syntax](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql.md).

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has many GraphQL API examples. Look for components that start with `graphql`, such as [graphqlRefresh](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/graphqlRefresh).

## Returns

A Promise object. The Promise isn’t resolved until the wire has received the latest data. The wire function might not be invoked again if the data that’s returned from the server hasn’t changed. Instead, wait for the Promise to resolve if you need to know when the refresh has completed. The actual value to which the Promise resolves is meaningless.

## Usage Considerations

Don't use `refreshGraphQL()` in a polling pattern with `setTimeout()` or `setInterval()`. Polling creates unnecessary server load and can degrade performance. Instead, refresh the data once after a mutating operation completes. If you can't determine when a mutation finishes, provide an explicit user-driven refresh action, such as a refresh button, rather than polling automatically.

**See Also**

- [_GraphQL API Developer Guide_: Use GraphQL API with Lightning Web Components](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc.html)