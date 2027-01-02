---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16b4017c1f39d91fd65b0cfa4f4d8295119ce99b8a071116a25ecd0e5f10bc0d
title: SearchResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-search-searchresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-search-searchresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72dfc22b075e5878b1edf1ccff4e80a6e84b0b657bc192c573bb234c223dec55
products:
  - Salesforce Platform
---

# SearchResult

The `search()` call returns a SearchResult object.

A SearchResult object has these fields.

| Name                    | Type                                            | Description                                                                                                                 |
| ----------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `queryId`               | string                                          | Unique identifier for the `SOSL` search.                                                                                    |
| `searchRecords`         | [SearchRecord](#searchrecord)[]                 | Array of SearchRecord objects, each of which contains an [sObject.](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) |
| `searchResultsMetadata` | [SearchResultsMetadata](#searchresultsmetadata) | Metadata for SearchRecords.                                                                                                 |

## SearchRecord

Represents an individual record returned from a search.

| Name                   | Type                                                              | Description                                                                                                    |
| ---------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `record`               | [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) | The individual record returned by the search.                                                                  |
| `searchRecordMetadata` | [SearchRecordMetadata](#searchrecordmetadata)                     | Metadata for `searchRecords`.                                                                                  |
| `snippet`              | [SearchSnippet](#searchsnippet)                                   | On the search results page, shows terms that match the search string, highlighted within the surrounding text. |

## SearchRecordMetadata

Metadata for search results at the record level.

| Name             | Type    | Description                                                                                                                                                                                                                                                              |
| ---------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `searchPromoted` | boolean | Indicates that an article has been promoted in search results. Admins define promoted search terms by adding promoted terms to knowledge articles. Users who search for these keywords see the article first in search results. Available in API version 42.0 and later. |
| `spellCorrected` | boolean | Indicates that a record matches a spell-corrected search term. Appears in the response only when true.                                                                                                                                                                   |

## SearchSnippet

Excerpts shown on search results pages for article, case, feed, and idea searches.

| Name          | Type                        | Description                                              |
| ------------- | --------------------------- | -------------------------------------------------------- |
| `text`        | string                      | The excerpt that contains the match for the search term. |
| `wholeFields` | [WholeFields](#wholefields) | The list of highlighted fields.                          |

## WholeFields

Contains the complete text of each field that contains highlighting for terms that match the search query. The highlighted terms are surrounded by `<mark>` tags.

| Name    | Type   | Description                        |
| ------- | ------ | ---------------------------------- |
| `name`  | string | The name of the highlighted field. |
| `value` | string | The highlighted text.              |

## SearchResultsMetadata

Global metadata for the search result.

| Name             | Type                                          | Description                                  |
| ---------------- | --------------------------------------------- | -------------------------------------------- |
| `entityMetadata` | [EntitySearchMetadata](#entitysearchmetadata) | Search results metadata at the object level. |

## EntitySearchMetadata

Metadata for search results at the object level.

| Name                      | Type                                                            | Description                                                                                      |
| ------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `fieldMetadata`           | [FieldLevelSearchMetadata](#fieldlevelsearchmetadata)           | Metadata for search results at the field level.                                                  |
| `searchPromotedMetadata`  | [EntitySearchPromotionMetadata](#entitysearchpromotionmetadata) | Metadata for search term promotion at the object level. Available in API version 42.0 and later. |
| `spellCorrectionMetadata` | [EntitySpellCorrectionMetadata](#entityspellcorrectionmetadata) | Metadata for spelling correction at the object level.                                            |
| `entityName`              | string                                                          | Identifies the object.                                                                           |

## FieldLevelSearchMetadata

Metadata for search results at the field level.

| Name    | Type   | Description      |
| ------- | ------ | ---------------- |
| `name`  | string | The field name.  |
| `label` | string | The field label. |
| `type`  | string | The field type.  |

## EntitySearchPromotionMetadata

Metadata for search term promotion at the object level. Appears in the response only when at least one article for an object is a promoted result. Available in API version 42.0 and later.

| Name                  | Type | Description                                            |
| --------------------- | ---- | ------------------------------------------------------ |
| `promotedResultCount` | int  | Count of promoted article results at the object level. |

## EntitySpellCorrectionMetadata

Metadata for spelling correction at the object level. Appears in the response only when at least one record for an object matches a spell-corrected search term.

| Name                     | Type    | Description                                                                                                                                                                   |
| ------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `correctedQuery`         | string  | The spell-corrected search term.                                                                                                                                              |
| `hasNonCorrectedResults` | boolean | If `true`, indicates that the user has access to at least one record that matches a search term that wasn't spell-corrected. Each object sometimes returns a different value. |

**See Also**

- [WITH SNIPPET](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_sosl_with_snippet.htm)
- [WITH SPELL_CORRECTION](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_sosl_with_spell_correction.htm)
