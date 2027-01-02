---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc3a7b6704166afdd0f1b7e2dc4ceca45e21042979d932f2ecc353377af5c492
title: Unified Object Search Config Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/responses/connect-responses-unified-object-search-config-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-config-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5e9c8923ae314c908c2c6f7a7ef91ba2d93d04d6a4e8817fd236f38e685eceb
products:
  - Industry Solutions
---

# Unified Object Search Config Metadata

Output representation of the unified search configuration metadata.

| Property Name                         | Type                                                            | Description                                                                                                                                                      | Filter Group and Version | Available Version |
| ------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `actionList`                          | [Action](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-action.md)                           | List of actions the end user can launch for a search result.                                                                                                     | Small, 59.0              | 59.0              |
| `aggregateFields`                     | [Field Representation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-field.md)              | Fields the end user can use to group the results.                                                                                                                | Small, 58.0              | 58.0              |
| `description`                         | String                                                          | Description of the search configuration metadata.                                                                                                                | Small, 58.0              | 58.0              |
| `filterType`                          | String                                                          | Type of the filter criteria to use for criteria-based search and filter. Possible values are:<ul><li>`GroupingAndAggregation`</li><li>`MultipleFields`</li></ul> | Small, 60.0              | 60.0              |
| `objectName`                          | String                                                          | Name of the `SearchConfig` object on which the search is performed and data is verified.                                                                         | Small, 58.0              | 58.0              |
| `resultDisplayFormat`                 | String                                                          | Display format of search results. Possible values are:<ul><li>`Card`</li><li>`List`</li></ul>                                                                    | Small, 60.0              | 60.0              |
| `resultFlexCard`                      | String                                                          | Name of the OmniStudio FlexCard used to display search results as cards.                                                                                         | Small, 60.0              | 60.0              |
| `searchAndFilterFields`               | [Searchable Criteria](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-searchable-criteria.md) | Filters that are retrieved as part of the search criteria configuration.                                                                                         | Small, 58.0              | 58.0              |
| `searchCriteriaConfigurationIsActive` | Boolean                                                         | Indicates whether the search criteria configuration is active (`true`) or not (`false`).                                                                         | Small, 58.0              | 58.0              |
| `searchCriteriaConfigurationLabel`    | String                                                          | User-friendly name for the `SearchConfig` object, which is defined when the search configuration is created.                                                     | Small, 58.0              | 58.0              |
| `searchCriteriaConfigurationName`     | String                                                          | Name of the search criteria configuration.                                                                                                                       | Small, 58.0              | 58.0              |
| `sortFields`                          | [Field Representation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-field.md)              | Set of fields within `SearchConfig` that can be used to sort search results.                                                                                     | Small, 58.0              | 58.0              |
