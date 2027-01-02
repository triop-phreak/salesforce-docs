---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ad3fabe809b956ecb597f27e557adf64faced60b3e9615e81a1a059a16f5373
title: getEnterpriseSearchSuggestions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/enterprise-search/reference-enterprise-search-suggestions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-suggestions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 875ef8b498cdfc9301c7047e73874cb6acfd217572a8d0c2597da9d86d4c7e91
products:
  - Salesforce Platform
---
# `getEnterpriseSearchSuggestions`

Use this wire adapter to return search suggestions as a user types. The response can include query suggestions and record suggestions from most recently used (MRU) records or the search index.

**note:** Unauthenticated guest users can call `getEnterpriseSearchSuggestions` on an LWR Experience Cloud site with Agentforce Coworker turned on. Guest users must pass a custom `configurationName`. Authenticated portal users are also supported.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchSuggestions } from "lightning/enterpriseSearchApi";

export default class MyComponent extends LightningElement {
  @wire(getEnterpriseSearchSuggestions, { suggestionRequest: "$searchOptions" })
  wiredSuggestions({ error, data }) {
    // handle error and data
  }
}
```

## Connect REST API Resource

```
POST  /connect/search/enterprise/suggestions
```

`getEnterpriseSearchSuggestions` uses this [Agentforce Coworker API resource](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-suggestions.html).

## Parameters

- `suggestionRequest`—(Required) Configuration object containing query parameters for the suggestions request. Accepts these properties:
  - `query`—(Required) The partial word or phrase the user typed.
  - `configurationName`—(Optional) The Query Configuration to apply. Defaults to `GLOBAL_SEARCH_BAR`. Guest users must pass a custom configuration. See [Query Configuration](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search.md#query-configuration).
  - `scope`—(Optional) Array of scope items specifying data sources or objects to search. Uses the same `Source` and `Object` format as `getEnterpriseSearchResults`. Omit to search all configured sources and objects. Each scope item has:
    - `type`—(Optional) `Source` or `Object`. Defaults to `Object`.
    - `apiName`—(Required) API name of the source (like `__CRM__` or `Slack`) or object (like `Account`) to search.
  - `includeHighlights`—(Optional) When `true`, matching terms are highlighted in suggestions with `<mark>` tags.
  - `queryLimit`—(Optional) Maximum number of query suggestions to return.
  - `recordLimit`—(Optional) Maximum number of record suggestions to return.

## Returns

A `Promise` that resolves with a [`SuggestionResults` object](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-suggestions.html).

## Usage

This example passes a query as the user types. It requests up to three query suggestions and five record suggestions from the `__CRM__` source. It also highlights matching terms and stores the returned suggestions.

```javascript
// enterpriseSearchSuggestions.js
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchSuggestions } from "lightning/enterpriseSearchApi";

export default class EnterpriseSearchSuggestions extends LightningElement {
  suggestionsRequest;
  suggestions = [];

  handleInput(query) {
    this.suggestionsRequest = {
      query: query,
      configurationName: "GLOBAL_SEARCH_BAR",
      recordLimit: 5,
      queryLimit: 3,
      includeHighlights: true,
      scope: [{ type: "Source", apiName: "__CRM__" }],
    };
  }

  @wire(getEnterpriseSearchSuggestions, {
    suggestionRequest: "$suggestionsRequest",
  })
  wiredSuggestions({ error, data }) {
    if (error) {
      console.error("Error fetching suggestions:", error);
      return;
    }
    if (data) {
      this.suggestions = data.suggestions || [];
    }
  }
}
```

## Suggestion Types

Query suggestions appear when earlier Results requests set `trackAsRecentQuery` to `true`. Use the `type` property to distinguish between query and record suggestions.

```javascript
if (suggestion.type === "Query") {
  // Handle query suggestion
  this.query = suggestion.searchTerm;
} else if (suggestion.type === "Record") {
  // Handle record suggestion
  const recordName = suggestion.record.fields.Name.value;
}
```

## Scoping Suggestions

Use the `scope` parameter to limit suggestions to specific data sources or objects, just like with `getEnterpriseSearchResults`.

```javascript
this.suggestionRequest = {
  query: "acc",
  scope: [
    { type: "Source", apiName: "__CRM__" },
    { type: "Object", apiName: "Account" },
  ],
};
```

**See Also**

- [`getEnterpriseSearchResults`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-results.md)
- [`getEnterpriseSearchSources`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-sources.md)
- [`getEnterpriseSearchSourceObjects`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-source-objects.md)
- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
