---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd1bc37c64232d160fd2d1d0ccd39ac39ab570fe6a039f14d2e49ecf86489edb
title: describeDataCategoryGroupStructures()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describedatacategorygroupstructures-describedatacategorygrou.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describedatacategorygroupstructures-describedatacategorygrou.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0c66af93f856da1b4f564607f3a1cda3559d6af20d727256a906ee488d4421f
products:
  - Salesforce Platform
---

# `describeDataCategoryGroupStructures()`

The describeDataCategoryGroupStructures() call returns an array of DescribeDataCategoryGroupStructureResult objects containing the category groups and categories associated with the specified objects.

| Name          | Type           | Description                                                                                                                                                                                                                   |
| ------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| description   | string         | The description of the data category group.                                                                                                                                                                                   |
| label         | string         | The label for the data category group in the Salesforce user interface.                                                                                                                                                       |
| name          | string         | The unique name used for API access to the data category group.                                                                                                                                                               |
| sobject       | string         | The object associated with the data category group.                                                                                                                                                                           |
| topCategories | DataCategory[] | A list of top level categories visible depending on the user's data category group visibility settings. For more information on data category group visibility, see “Data Category Visibility” in the Salesforce online help. |

## DataCategory

| Name                | Type           | Description                                                       |
| ------------------- | -------------- | ----------------------------------------------------------------- |
| childDataCategories | DataCategory[] | A recursive list of visible sub categories in the data category.  |
| label               | string         | The label for the data category in the Salesforce user interface. |
| name                | string         | The unique name used for API access to the data category.         |
