---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ded8ad11245622a898b49eecf4df141b6e4d51435a3fa15886859f3a2dc028cc
title: getEnterpriseSearchResults
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/enterprise-search/reference-enterprise-search-results.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17adf125410a194eed77ed5ba7d9854a5befde1cdb6cc7b9450164448170afdb
products:
  - Salesforce Platform
---
# `getEnterpriseSearchResults`

Search across configured Agentforce Coworker data sources with keyword matching. The adapter returns records, optional highlighted snippets, optional content chunks, and metadata for a results page.

**note:** `getEnterpriseSearchResults` isn't supported for unauthenticated guest users in Aura or LWR sites. Authenticated portal users on an Experience Cloud site are supported.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchResults } from "lightning/enterpriseSearchApi";

export default class MyComponent extends LightningElement {
  @wire(getEnterpriseSearchResults, { resultsRequest: "$searchOptions" })
  wiredResults({ error, data }) {
    // handle error and data
  }
}
```

## Connect REST API Resource

```
POST /connect/search/enterprise/results
```

`getEnterpriseSearchResults` uses this [Agentforce Coworker API resource](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-results.html).

## Parameters

- `resultsRequest`—(Required) Configuration object containing query parameters for the search request. Accepts these properties:
  - `query`—(Required) The word or phrase to search for.
  - `configurationName`—(Optional) The Query Configuration to apply. Defaults to `GLOBAL_SEARCH_BAR`, which applies the Einstein Global Search Bar configuration for the user's profile. See [Query Configuration](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search.md#query-configuration).
  - `scope`—(Optional) Array of scope items specifying data sources or objects to search. Omit to search all configured sources and objects. Each scope item has:
    - `type`—(Optional) `Source` or `Object`. Defaults to `Object`.
    - `apiName`—(Required) API name of the source (like `__CRM__` or `Slack`) or object (like `Account`) to search.
  - `includeHighlights`—(Optional) When `true`, the response includes highlighted snippets that match the search term.
  - `includeChunks`—(Optional) When `true`, the response includes chunked content segments from matched results.
  - `rankingMode`—(Optional) Ranking algorithm: `Buckets` or `Interleaved`. Default is `Buckets`.
  - `pageSize`—(Optional) Number of results per page. Range is 1-200. Default is 20.
  - `pageToken`—(Optional) Token from a previous response's `queryInfo.nextPageToken` to retrieve the next page of results.
  - `trackAsRecentQuery`—(Optional) When `true`, the query appears in the user's recent searches and feeds query suggestions from `getEnterpriseSearchSuggestions`.

## Returns

A `Promise` that resolves with a [`SearchResults` object](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-results.html).

## Usage

Use `getEnterpriseSearchResults` from `lightning/enterpriseSearchApi` to retrieve results reactively. This example searches for records and displays them in a component.

```javascript
// enterpriseSearchResults.js
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchResults } from "lightning/enterpriseSearchApi";

export default class EnterpriseSearchResults extends LightningElement {
  searchOptions;
  results = [];

  handleSearch(query) {
    this.searchOptions = {
      query: query,
      configurationName: "GLOBAL_SEARCH_BAR",
      includeHighlights: true,
    };
  }

  @wire(getEnterpriseSearchResults, { resultsRequest: "$searchOptions" })
  wiredResults({ error, data }) {
    if (error) {
      console.error("Error fetching search results:", error);
      return;
    }
    if (data) {
      this.results = data.results || [];
    }
  }
}
```

## Pagination

When more results are available, `queryInfo.nextPageToken` is present. Pass it as `pageToken` in your next request to retrieve the next page. If `nextPageToken` is absent or `null`, there are no more results.

```javascript
this.searchOptions = {
  query: "acme",
  pageToken: data.queryInfo.nextPageToken,
};
```

## Scoping Results

Use the `scope` parameter to search specific data sources or objects. Get source API names from `getEnterpriseSearchSources` and object API names from `getEnterpriseSearchSourceObjects`.

```javascript
this.searchOptions = {
  query: "quarterly earnings",
  scope: [
    { type: "Source", apiName: "__CRM__" },
    { type: "Object", apiName: "Account" },
  ],
};
```

**See Also**

- [`getEnterpriseSearchSources`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-sources.md)
- [`getEnterpriseSearchSourceObjects`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-source-objects.md)
- [`getEnterpriseSearchSuggestions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-suggestions.md)
- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
