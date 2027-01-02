---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1670654428fda0e7a19bf81f6a4766e171d2bda91614f8a760ee51e4348a468
title: Unified Object Search Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/responses/connect-responses-unified-object-search-result-data.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-result-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96a355e375660fb08880e8840542f8fc5f1fe74ba661695ec3ff8e5b4764c995
products:
  - Industry Solutions
---

# Unified Object Search Result

Output representation of the unified object search data result records.

| Property Name         | Type                                                                                              | Description                                                                                                                                                                    | Filter Group and Version | Available Version |
| --------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `searchResultFields`  | [Unified Object Search Result Field](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-result-field.md)[]   | The fields selected in the search criteria configuration that are used for grouping and aggregating search results. Returns an empty array when `fetchAllRecordIds` is `true`. | Small, 58.0              | 58.0              |
| `searchResultRecords` | [Unified Object Search Result Record](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-result-record.md)[] | Information on the various fields and value map list. When `fetchAllRecordIds` is `true`, contains only record IDs (one per row).                                              | Small, 58.0              | 58.0              |
