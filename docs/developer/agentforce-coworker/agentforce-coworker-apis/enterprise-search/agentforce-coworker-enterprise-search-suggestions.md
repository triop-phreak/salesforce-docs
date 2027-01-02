---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e975952ff734a9fa5dbf80f9d49ef1610719cc3d0618a424dbe8bc81e61e0348
title: Get Suggestions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/enterprise-search/agentforce-coworker-enterprise-search-suggestions.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-suggestions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0bac89330049290678e5e287d9df21c0c29ca587e09d23cd7b903a55438f292
products:
  - Agentforce
---
# Get Suggestions

Returns search suggestions as a user types. The response can include query suggestions and record suggestions from most recently used (MRU) records or the search index.

Unauthenticated guest users can call this resource on an LWR Experience Cloud site with Agentforce Coworker turned on. Guest users must pass a custom `configurationName`. Authenticated portal users are also supported. See [Guest and Portal Users](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-guest-and-portal-users.md).

## HTTP Request

```http
POST /services/data/v68.0/connect/search/enterprise/suggestions
```

## Request Body

| Property            | Type    | Description                                                                                                                                                             |
| ------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `query`             | String  | Partial word or phrase that the user typed. Required.                                                                                                                   |
| `configurationName` | String  | Query Configuration to apply. Defaults to `GLOBAL_SEARCH_BAR`. Guest and portal users must pass a custom configuration. See Phase 3: Choose a Query Configuration. |
| `includeHighlights` | Boolean | Indicates whether matching terms are highlighted in suggestions (`true`) or not (`false`).                                                                              |
| `queryLimit`        | Integer | Maximum number of query suggestions to return.                                                                                                                          |
| `recordLimit`       | Integer | Maximum number of record suggestions to return.                                                                                                                         |
| `scope`             | Array   | Data sources or objects to search. Uses the same `Source` and `Object` shape as the Results API.                                                                        |

## Example Request

```json
{
  "query": "sa",
  "configurationName": "GLOBAL_SEARCH_BAR",
  "scope": [
    {
      "type": "Source",
      "apiName": "__CRM__"
    }
  ],
  "includeHighlights": true,
  "queryLimit": 3,
  "recordLimit": 5
}
```

## Response Body

| Property             | Type   | Description                                                                                                                                                              |
| -------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `metadata`           | Object | Metadata for the sources and objects included in the response.                                                                                                           |
| `queryInfo`          | Object | Query execution information for the response.                                                                                                                            |
| `queryInfo.queryId`  | String | Unique identifier of the query for click tracking.                                                                                                                       |
| `suggestions`        | Array  | Suggestions returned for the query.                                                                                                                                      |
| `suggestions.type`   | String | Type of suggestion. `Query` is a suggested search query. `Record` is a matching record from the user's recently accessed records or the search index.                    |
| `suggestions.origin` | String | Origin of the record suggestion. `Mru` means the suggestion comes from the user's most recently used records. `Search` means the suggestion comes from the search index. |

## Example Response

```json
{
  "queryInfo": {
    "queryId": "14xy1bdrb1z0n"
  },
  "suggestions": [
    {
      "type": "Query",
      "origin": null,
      "searchTerm": "Sarah",
      "highlights": "<mark>Sa</mark>rah"
    },
    {
      "type": "Record",
      "origin": "Mru",
      "record": {
        "id": "003XX00000BiTZR",
        "objectApiName": "Contact",
        "fields": {
          "Name": {
            "displayValue": "<mark>Sa</mark>ra Smith",
            "value": "Sara Smith"
          }
        }
      }
    }
  ]
}
```

Use `metadata.sources` and `metadata.objects` to populate a scope picker in your UI.

## Suggestion Types

| Type     | Description                                                                                                                                                                                                               |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Query`  | A suggested search query. `searchTerm` contains the suggestion text. When `includeHighlights` is `true`, `highlights` wraps the matching portion in `<mark>` tags.                                                        |
| `Record` | A matching record from the user’s recently accessed records or the search index. `record` includes `id`, `objectApiName`, `fields`, and optional `sourceUrl`. For relationship fields, `value` is a nested record object. |

## Suggestion Origins

| Origin   | Description                                                  |
| -------- | ------------------------------------------------------------ |
| `Mru`    | Suggestion comes from the user’s most recently used records. |
| `Search` | Suggestion comes from the search index.                      |

Recent queries appear in Suggestions when earlier Results requests set `trackAsRecentQuery` to `true`. See [Enterprise Search Results API](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-results.md).

## Lightning Web Component Wire Adapter

Use `getEnterpriseSearchSuggestions` from `lightning/enterpriseSearchApi`. For unauthenticated guest users, this adapter works in both Aura and LWR Experience Cloud sites. The sample below is for an internal user. Guest and portal users must pass a custom `configurationName` instead of `GLOBAL_SEARCH_BAR`. See [Guest and Portal Users](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-guest-and-portal-users.md).

```javascript
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchSuggestions } from "lightning/enterpriseSearchApi";

export default class MyComponent extends LightningElement {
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

  @wire(getEnterpriseSearchSuggestions, { suggestionRequest: "$suggestionsRequest" })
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
