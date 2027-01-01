---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 930cc196797153fff81338fabb819a19fba75a6c5e25cf886a741601dd763c14
title: Get Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/enterprise-search/agentforce-coworker-enterprise-search-results.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c846dc28506a13f938b959dcabbdfe39e41dad2a8f34129166e6b31f8244afd1
products:
  - Agentforce
---
# Get Results

Search across configured Agentforce Coworker data sources with keyword matching. Use this resource to return records, optional highlighted snippets, optional content chunks, and metadata for a results page.

Unauthenticated guest users get only Data Cloud DMO records from this resource. Authenticated portal users on an Experience Cloud site can call it through the wire adapter. See [Guest and Portal Users](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-guest-and-portal-users.md).

## HTTP Request

```http
POST /services/data/v68.0/connect/search/enterprise/results
```

## Request Body

| Property             | Type    | Description                                                                                                                                                                                  |
| -------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `query`              | String  | Word or phrase to search for. Required.                                                                                                                                                      |
| `configurationName`  | String  | Query Configuration to apply. Defaults to `GLOBAL_SEARCH_BAR`, which applies the Einstein Global Search Bar configuration for the user's profile. See Phase 3: Choose a Query Configuration. |
| `includeChunks`      | Boolean | Indicates whether the response includes chunked content segments from matched results (`true`) or not (`false`).                                                                             |
| `includeHighlights`  | Boolean | Indicates whether the response includes highlighted snippets that match the search term (`true`) or not (`false`).                                                                           |
| `pageSize`           | Integer | Number of results per page. Values are `1` through `200`. If unspecified, the default value is `20`.                                                                                         |
| `pageToken`          | String  | Token from a previous response's `queryInfo.nextPageToken`.                                                                                                                                  |
| `rankingMode`        | String  | Ranking algorithm: `Buckets` or `Interleaved`.                                                                                                                                               |
| `scope`              | Array   | Data sources or objects to search. See Scope Search Results.                                                                                                                                 |
| `trackAsRecentQuery` | Boolean | Indicates whether the query appears in the user's recent searches and can feed Suggestions query suggestions (`true`) or not (`false`).                                                      |

Each `scope` item contains `apiName` and `type`. `Source` searches all objects from a data source. `Object` searches a specific object. If omitted, `type` defaults to `Object`.

```shell
POST /services/data/v68.0/connect/search/enterprise/results
Authorization: Bearer {ACCESS_TOKEN}
Content-Type: application/json
Sforce-Call-Options: client=<your-client-name>
```

## Example

```json
{
  "query": "quarterly earnings",
  "configurationName": "GLOBAL_SEARCH_BAR",
  "scope": [
    {
      "type": "Source",
      "apiName": "__CRM__"
    },
    {
      "type": "Source",
      "apiName": "Slack"
    },
    {
      "type": "Object",
      "apiName": "SomeDMO__dlm"
    }
  ],
  "includeHighlights": true,
  "includeChunks": true,
  "pageSize": 20,
  "rankingMode": "Interleaved",
  "trackAsRecentQuery": true
}
```

> **Note:** Whether disabled data sources are searched depends on `configurationName`.
>
> - `GLOBAL_SEARCH_BAR`, or `configurationName` omitted: objects from disabled sources are excluded.
> - Any other configuration name: objects from disabled sources are included. A disabled source is hidden from the Global Search Bar experience, not from an explicit configuration.

## Response Body

| Property                         | Type   | Description                                                                                                                                                                                                               |
| -------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.objects`               | Object | Labels, fields, and theme info for each object type in the results.                                                                                                                                                       |
| `metadata.sources`               | Object | API name, label, and theme info for each source in the results.                                                                                                                                                           |
| `queryInfo.queryId`              | String | Unique query identifier. Useful for click tracking.                                                                                                                                                                       |
| `queryInfo.nextPageToken`        | String | Token to pass as `pageToken` for the next page. Absent or `null` when there are no more results.                                                                                                                          |
| `queryInfo.objects`              | Object | Per-object display fields, match counts, and status.                                                                                                                                                                      |
| `queryInfo.sources`              | Array  | Sources that were queried.                                                                                                                                                                                                |
| `results[]`                      | Array  | Search results.                                                                                                                                                                                                           |
| `results[].record`               | Object | Record data.                                                                                                                                                                                                              |
| `results[].record.id`            | String | Record ID.                                                                                                                                                                                                                |
| `results[].record.objectApiName` | String | Object API name, such as `Account`.                                                                                                                                                                                       |
| `results[].record.fields`        | Object | Field values with `value` and optional `displayValue`. A field with no value returns `{ "value": null, "displayValue": null }`. For relationship fields, `value` is a nested record object. See [Localization Limitations](#localization-limitations). |
| `results[].record.sourceUrl`     | String | URL of the original source record. Present for external sources.                                                                                                                                                          |
| `results[].snippets`             | Array  | Matching text snippets when `includeHighlights` is `true`.                                                                                                                                                                |
| `results[].chunks`               | Array  | Text chunks when `includeChunks` is `true`.                                                                                                                                                                               |

## Example Response

```json
{
  "queryInfo": {
    "queryId": "-fbyuuvwzpb4x",
    "nextPageToken": "eyJjdXJzA2Mjg3fQ=="
  },
  "results": [
    {
      "record": {
        "id": "001XX000003DHP0",
        "objectApiName": "Account",
        "fields": {
          "Name": {
            "value": "Dickenson plc"
          },
          "BillingCity": {
            "value": "Lawrence"
          }
        }
      },
      "snippets": [],
      "chunks": []
    }
  ]
}
```

## Scope Search Results

The `scope` property controls which data is searched. Each item has a `type` and an `apiName`.

| Type     | Description                            | Example                                      |
| -------- | -------------------------------------- | -------------------------------------------- |
| `Source` | Search all objects from a data source. | `{ "type": "Source", "apiName": "__CRM__" }` |
| `Object` | Search a specific object.              | `{ "type": "Object", "apiName": "Account" }` |

When `type` is omitted, it defaults to `Object`. Mix source and object items:

```json
{
  "scope": [
    { "type": "Source", "apiName": "Slack" },
    { "type": "Object", "apiName": "Account" }
  ]
}
```

This request searches all Slack objects plus the Account CRM object.

Get source API names from the [Enterprise Search Sources API](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-sources.md). Get object API names from the [Enterprise Search Source Objects API](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-source-objects.md).

## Paginate Results

When more results are available, `queryInfo.nextPageToken` is present. Send it as `pageToken` in the next request. If `nextPageToken` is absent or `null`, there are no more results.

## Localization Limitations

This resource doesn’t localize these record field value types in `results[].record.fields`. Apply locale formatting or translation in your client before you show these values. The limitation applies to standard and custom fields, including fields returned through relationships. Date and date/time fields are localized and aren’t in this list. Time fields aren’t localized.

> **Note:** For Date, Date/Time, and Time fields, `value` is currently a numeric epoch timestamp in milliseconds, and `displayValue` carries the formatted string. Plan for `value` to become an ISO 8601 string. Don’t depend on the numeric timestamp representation.

| Affected fields                         | Examples                                                | Limitation                                                                      |
| --------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Time (`Time`)                           | Custom Time fields                                      | Time values aren’t formatted for the user’s locale.                             |
| Number (`Integer`, `Long`, `Double`)    | `Account.NumberOfEmployees`, custom Number fields       | Locale-specific decimal and digit-grouping separators aren’t applied.           |
| Currency (`Currency`)                   | `Opportunity.Amount`, `Account.AnnualRevenue`           | Localized currency symbols, separators, and monetary formatting aren’t applied. |
| Percent (`Percent`)                     | `Opportunity.Probability`, custom Percent fields        | Localized percentage formatting isn’t applied.                                  |
| Picklist (`Picklist`)                   | `Opportunity.StageName`, `Case.Status`, `Lead.Industry` | Values aren’t replaced with labels translated into the user’s language.         |
| Multi-select picklist (`MultiPicklist`) | Custom Multi-Select Picklist fields                     | Selected values aren’t replaced with translated labels.                         |
| Record type names                       | `RecordType.Name`                                       | Names aren’t translated into the user’s language.                               |

A field can include a `displayValue`, but for the field types listed here its presence doesn’t guarantee a localized or translated value. For example, a picklist’s `StageName.value` stays `Qualification` rather than a translated stage label.

## Lightning Web Component Wire Adapter

Use `getEnterpriseSearchResults` from `lightning/enterpriseSearchApi` to retrieve results reactively. For unauthenticated guest users, this adapter returns only Data Cloud DMO records. Portal users must use this adapter, because REST requests to Results return a `401` error. Guest and portal users must pass a custom `configurationName` instead of `GLOBAL_SEARCH_BAR`. The sample below is for an internal user. See [Guest and Portal Users](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-guest-and-portal-users.md).

```javascript
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchResults } from "lightning/enterpriseSearchApi";

export default class MyComponent extends LightningElement {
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
