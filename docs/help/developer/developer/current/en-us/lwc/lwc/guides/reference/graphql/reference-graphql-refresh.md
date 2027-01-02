---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e19faad2ce5a1ba846b3d9ca71d6013ae76eea8120df7ff08b01969f96308b9
title: refresh
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/graphql/reference-graphql-refresh.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-refresh.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a965ed3a8a4e7b0b505301f784b753309cc3812b2ea1be31a0fe792b8fd377b
products:
  - Salesforce Platform
---
# `refresh`

The [`lightning/graphql` module](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-wire.md) caches your query results for faster loading. To update the cache and get fresh data, use the `refresh` method that's returned by the wire adapter.

**note:** `lightning/graphql` doesn’t currently support Mobile Offline use cases. For more information, see [GraphQL API Wire Adapter Comparison](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-intro.md).

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { gql, graphql } from "lightning/graphql";

export default class MyGQLQuery extends LightningElement {
  records;
  errors;
  _refresh;

  @wire(graphql, {
    query: gql`
      // your query here
    `,
  })
  graphqlQueryResults({ data, errors, refresh }) {
    if (data) { //do something }
    this.errors = errors;
    this._refresh = refresh;
  }
  async handleRefresh() {
    return this._refresh();
  }
}
```

## GraphQL API Resource

```html
POST /graphql
```

The GraphQL wire adapter uses this [GraphQL API resource](https://developer.salesforce.com/docs/platform/graphql/references/graphql?meta=Graphql).

For information on parameters and returned data, see the [`lightning/graphql` module documentation](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-wire.md).

## `refresh` Method

`refresh` reuses the current query, variables, and operation name. It returns a Promise object. The Promise resolves when fresh data is delivered through the wire.

Use the `refresh` method after a mutation or any external change when you want fresh data, or to bypass cached results.

For more information, see [Update Cached Query Results](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-refresh.html) in the _GraphQL API Developer Guide_.

## Usage Considerations

Don't use `refresh()` in a polling pattern with `setTimeout()` or `setInterval()`. Polling creates unnecessary server load and can degrade performance. Instead, refresh the data once after a mutating operation completes. If you can't determine when a mutation finishes, provide an explicit user-driven refresh action, such as a refresh button, rather than polling automatically.
