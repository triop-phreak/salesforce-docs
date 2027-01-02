---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbf2705f81f9a4e72737b7d854f16d218f7a02a493c89cf63ab355b8fbbfc233
title: Criteria-Based Search Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/resources/connect-resources-criteria-based-search.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-criteria-based-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3ea0c1f814ab0a26cc8e249892d668e8e1be6ade08e0fff233b830b925e3f48
products:
  - Industry Solutions
---

# Criteria-Based Search Results

Returns the results for search based on the searchable object configuration and search criteria configuration defined by the admin.

## Resource



```nolang
/connect/criteria-based-search/searchable-object/results
```

## Example



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/criteria-based-search/searchable-object/results
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "searchCriteriaConfigurationName": "Config_Name",
  "pageNumber": 1,
  "pageSize": 50,
  "freeTextFieldName": "Field Name",
  "globalSearchTerm": "Keyword",
  "offset": 0,
  "fetchAllRecordIds": false,
  "aggregationCriteriaFieldset": [
    "ProviderType",
    "FacilityName"
  ],
  "sortingCriteriaFieldset": [
    {
      "isSortAscending": false,
      "sortFieldName": "FacilityName"
    }
  ],
  "searchCriteria": [
    {
      "searchCriteriaFieldName": "ProviderType",
      "searchCriteriaFieldOperator": "like",
      "searchFieldCriteriaValueList": [
        "Medical Doctor"
      ],
      "searchCriteriaFieldType": "text"
    }
  ]
}
```

### Properties

| Name                              | Type                                                                                                         | Description                                                                                                                                                                                                                                                                                                                                                                       | Required or Optional | Available Version |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `aggregationCriteriaFieldset`     | String[]                                                                                                     | Fields that you select in the search criteria configuration as the basis for querying data.                                                                                                                                                                                                                                                                                       | Optional             | 58.0              |
| `freeTextFieldName`               | String                                                                                                       | Name of the search criteria field used by the user for the search.                                                                                                                                                                                                                                                                                                                | Optional             | 58.0              |
| `fetchAllRecordIds`               | Boolean                                                                                                      | When set to `true`, returns up to 2,000 matching record IDs in a single response. When enabled:<ul><li>`searchResultFields` returns an empty array</li><li>`searchResultRecords` contains only record IDs (one per row.)</li><li>`pageNumber`, `pageSize`, `offset`, `summary`, and `mapData` are omitted.</li></ul> When set to `false` or omitted, standard pagination applies. | Optional             | 67.0              |
| `globalSearchTerm`                | String                                                                                                       | The keyword that you use to perform a comprehensive search across all text-indexed columns of the specified object.                                                                                                                                                                                                                                                               | Optional             | 61.0              |
| `latitude`                        | Double                                                                                                       | User's latitude that’s used to find search results within a certain distance from the user’s location.                                                                                                                                                                                                                                                                            | Optional             | 58.0              |
| `longitude`                       | Double                                                                                                       | User's longitude that’s used to find search results within a certain distance from the user’s location.                                                                                                                                                                                                                                                                           | Optional             | 58.0              |
| `offset`                          | Integer                                                                                                      | Number of records to skip before searching for records. The default value is `0`.                                                                                                                                                                                                                                                                                                 | Optional             | 61.0              |
| `pageNumber`                      | Integer                                                                                                      | Number of the page you want returned. If you don’t specify a value, the first page is returned by default.                                                                                                                                                                                                                                                                        | Optional             | 58.0              |
| `pageSize`                        | Integer                                                                                                      | Number of search result records on each page.                                                                                                                                                                                                                                                                                                                                     | Optional             | 58.0              |
| `searchCriteria`                  | [Unified Object Search Criteria](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-unified-object-search-field-criteria.md)[]     | Name of the search criteria configuration.                                                                                                                                                                                                                                                                                                                                        | Optional             | 58.0              |
| `searchCriteriaConfigurationName` | String                                                                                                       | Name of the search definition.                                                                                                                                                                                                                                                                                                                                                    | Optional             | 58.0              |
| `sortingCriteriaFieldset`         | [Unified Object Search Sort By Field](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-unified-object-search-sort-by-field.md)[] | Details of the fields that you use to sort the search results.                                                                                                                                                                                                                                                                                                                    | Required             | 58.0              |

## Response Body for POST

[Unified Object Search Data](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-unified-object-search-data-output.md)
