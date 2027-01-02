---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a2c55a305a8900fbc9a5194f4f9fc346819a4ba3360ce7933542874331aa444
title: getEnterpriseSearchSources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/enterprise-search/reference-enterprise-search-sources.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-sources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87e512f04ca00afa801d597e6cc5a57bd7cff19604434f12a524998c0566a261
products:
  - Salesforce Platform
---
# `getEnterpriseSearchSources`

Use this wire adapter to list the search sources configured for Agentforce Coworker. The returned API names can be used to scope `getEnterpriseSearchResults` and `getEnterpriseSearchSuggestions` requests. For federated sources, the response also includes the current user's authentication status.

**note:** Unauthenticated guest users can call `getEnterpriseSearchSources` on an LWR Experience Cloud site with Agentforce Coworker turned on. Authenticated portal users are also supported.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchSources } from "lightning/enterpriseSearchApi";

export default class MyComponent extends LightningElement {
  @wire(getEnterpriseSearchSources, {})
  wiredSources({ error, data }) {
    // handle error and data
  }
}
```

## Connect REST API Resource

```
GET  /connect/search/enterprise/sources
```

`getEnterpriseSearchSources` uses this [Agentforce Coworker API resource](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-sources.html).

## Parameters

This adapter does not accept any parameters.

## Returns

A `Promise` that resolves with a [`SourcesMetadata` object](https://developer.salesforce.com/docs/platform/connect-rest-api/references/guide/agentforce-coworker-enterprise-search-sources.html).

## Usage

This example fetches sources and returns them.

```javascript
// enterpriseSearchSources.js
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchSources } from "lightning/enterpriseSearchApi";

export default class EnterpriseSearchSources extends LightningElement {
  sources = [];

  @wire(getEnterpriseSearchSources, {})
  wiredSources({ error, data }) {
    if (error) {
      console.error("Error fetching sources:", error);
      return;
    }
    if (data) {
      this.sources = data.sources || [];
    }
  }
}
```

## Use Source API Names in Scope

Get the API name from each source and use it in the `scope` parameter of `getEnterpriseSearchResults` and `getEnterpriseSearchSuggestions` requests.

```javascript
// After fetching sources, use the apiName in scope
this.searchOptions = {
  query: "acme",
  scope: [{ type: "Source", apiName: source.apiName }],
};
```

## Handle Federated Sources

For federated sources like Google Calendar or external connectors, check the `authenticated` property to determine if the user needs to connect their account before including that source in a scoped search.

```javascript
const unauthenticatedSources = this.sources.filter(
  (source) => source.connectionInfo && !source.connectionInfo.authenticated,
);

if (unauthenticatedSources.length > 0) {
  // Prompt user to connect their federated accounts
}
```

**See Also**

- [`getEnterpriseSearchResults`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-results.md)
- [`getEnterpriseSearchSourceObjects`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-source-objects.md)
- [`getEnterpriseSearchSuggestions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-suggestions.md)
- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
