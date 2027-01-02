---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3be1ae8646199eca85fabd9ba939a3bf95abbffc18180fcf7bd80494ffa31251
title: Searchable Criteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/responses/connect-responses-searchable-criteria.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-searchable-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be633114708444f667df2f473dbdce51c024125a00f7b39c24f1f9305cd69439
products:
  - Industry Solutions
---

# Searchable Criteria

Output representation of the filter that is returned as part of the search configuration metadata.

| Property Name                       | Type     | Description                                                                                                  | Filter Group and Version | Available Version |
| ----------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `options`                           | String[] | Options for distance and other special fields.                                                               | Small, 58.0              | 58.0              |
| `searchFieldLabel`                  | String   | Display name of the field on the UI.                                                                         | Small, 58.0              | 58.0              |
| `searchFieldName`                   | String   | API name of the field.                                                                                       | Small, 58.0              | 58.0              |
| `searchFieldSourceObjectFieldName`  | String   | API name of the source field.                                                                                | Small, 58.0              | 58.0              |
| `searchFieldSourceObjectName`       | String   | Primary domain for lookup type field.                                                                        | Small, 58.0              | 58.0              |
| `searchFieldSourceObjectRecordType` | String   | Default record type ID of the source object.                                                                 | Small, 58.0              | 58.0              |
| `searchFieldType`                   | String   | Type of the filter. <br>Possible values are:<br><ul><li>`Text`</li><li>`Lookup`</li><li>`Picklist`</li></ul> | Small, 58.0              | 58.0              |
