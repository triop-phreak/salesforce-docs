---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c102006f217802f62b693e2b19b1ee61eacf06fea27b0d0ae206e84568651c42
title: Unified Object Search Result Map Data Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/responses/connect-responses-unified-object-search-result-map-data-record.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-result-map-data-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07f2305dcbbdc96d8e7dd9582c6219020394e18d26ab3cf7dad1501315859023
products:
  - Industry Solutions
---

# Unified Object Search Result Map Data Record

Output representation of the unified object search result map data record.

| Property Name    | Type   | Description                                                                       | Filter Group and Version | Available Version |
| ---------------- | ------ | --------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `id`             | String | ID of the record whose location appears in search results.                        | Small, 61.0              | 61.0              |
| `latitude`       | Double | Latitude of the record that’s used for marking the record’s location on the map.  | Small, 61.0              | 61.0              |
| `longitude`      | Double | Longitude of the record that’s used for marking the record’s location on the map. | Small, 61.0              | 61.0              |
| `mapDescription` | String | Description of the map marker associated with the record.                         | Small, 61.0              | 61.0              |
| `mapTitle`       | String | Title of the map marker associated with the record.                               | Small, 61.0              | 61.0              |
