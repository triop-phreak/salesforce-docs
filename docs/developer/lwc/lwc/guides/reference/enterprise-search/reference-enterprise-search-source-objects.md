---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4816297e868cdd9d626a0369fa4b8a6572ebe52c7e0516e595ab068b285f47a6
title: getEnterpriseSearchSourceObjects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/enterprise-search/reference-enterprise-search-source-objects.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-source-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfc7185533587f933f53dc0b9b4212cdd281e7c0b6ae6a131ad15cc9d5a84b53
products:
  - Salesforce Platform
---
# `getEnterpriseSearchSourceObjects`

Use this wire adapter to list the searchable objects in a search source. The returned object API names can be used to scope `getEnterpriseSearchResults` and `getEnterpriseSearchSuggestions` requests with `Object` scope items.

**note:** Unauthenticated guest users can call `getEnterpriseSearchSourceObjects` on an LWR Experience Cloud site with Agentforce Coworker turned on. Guest users must pass a custom `configurationName`. Authenticated portal users are also supported.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchSourceObjects } from "lightning/enterpriseSearchApi";

export default class MyComponent extends LightningElement {
  @wire(getEnterpriseSearchSourceObjects, { sourceApiName: "Slack" })
  wiredObjects({ error, data }) {
    // handle error and data
  }
}
```

## Connect REST API Resource

```
GET /connect/search/enterprise/sources/{sourceApiName}/objects
```

`getEnterpriseSearchSourceObjects` uses this [Agentforce Coworker API resource](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-source-objects.html).

## Parameters

- `sourceApiName`—(Required) API name of the search source. Get this value from `getEnterpriseSearchSources`.
- `configurationName`—(Optional) Query Configuration that determines which objects are searchable. Defaults to `GLOBAL_SEARCH_BAR`. Guest users must pass a custom configuration.

## Returns

A `Promise` that resolves with a [`SourceObjects` object](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-source-objects.html).

## Usage

This example is for an authenticated user and omits `configurationName`, so it uses `GLOBAL_SEARCH_BAR`. Guest users must pass a custom `configurationName`.

```javascript
// enterpriseSearchSourceObjects.js
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchSourceObjects } from "lightning/enterpriseSearchApi";

export default class EnterpriseSearchSourceObjects extends LightningElement {
  objects = [];

  @wire(getEnterpriseSearchSourceObjects, { sourceApiName: "Slack" })
  wiredObjects({ error, data }) {
    if (error) {
      console.error("Error fetching source objects:", error);
      return;
    }
    if (data) {
      this.objects = data.objects || [];
    }
  }
}
```

## Use Object API Names in Scope

After fetching objects from a source, use their API names in the `scope` parameter of `getEnterpriseSearchResults` and `getEnterpriseSearchSuggestions` requests.

```javascript
this.searchOptions = {
  query: "quarterly report",
  scope: [
    { type: "Object", apiName: "Opportunity" },
    { type: "Object", apiName: "Account" },
  ],
};
```

## Combine with Other Scope Types

You can mix object and source scope items in a single request. For example, search all Slack objects plus specific CRM objects.

```javascript
this.searchOptions = {
  query: "acme",
  scope: [
    { type: "Source", apiName: "Slack" },
    { type: "Object", apiName: "Account" },
  ],
};
```

**See Also**

- [`getEnterpriseSearchResults`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-results.md)
- [`getEnterpriseSearchSuggestions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-suggestions.md)
- [`getEnterpriseSearchSources`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-sources.md)
- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
