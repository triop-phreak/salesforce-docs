---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7322fb181817f16f6253e7945f365afc8097e02ef67c882754f5e623f31dc985
title: Decision Matrix Column Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-decision-matrix-column.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-column.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd86bb74f1b5ff078e79edcdf13f795022fb6a42de041fec46ff1e6075730e20
products:
  - Industry Solutions
---

# Decision Matrix Column Input

Input representation of the information required to add, update, or delete columns in a decision matrix.

## Properties

| Name              | Type    | Description                                                                                                                                                                | Required or Optional                                                                     | Available Version |
| ----------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------- |
| `action`          | String  | The type of action you want to perform on a column.<br>Possible values are:<br><ul><li>`delete`</li><li>`update`</li></ul>                                                 | Required<br>Note: Leave this field blank if you’re adding a column in a decision matrix. | 53.0              |
| `apiName`         | String  | The API name of a column.                                                                                                                                                  | Optional                                                                                 | 53.0              |
| `columnType`      | String  | The type of a column.<br>Possible values are:<br><ul><li>`Input`</li><li>`Output`</li></ul>                                                                                | Required                                                                                 | 53.0              |
| `dataType`        | String  | The data type of a column.                                                                                                                                                 | Optional                                                                                 | 53.0              |
| `displaySequence` | Integer | The display sequence of a column.                                                                                                                                          | Optional                                                                                 | 53.0              |
| `id`              | String  | The ID of the column record to be updated or deleted.                                                                                                                      | Required<br>Note: Leave this field blank if you’re adding a column in a decision matrix. | 53.0              |
| `name`            | String  | The name of a column.                                                                                                                                                      | Required                                                                                 | 53.0              |
| `rangeValues`     | String  | The range values of a column. The range columns contain a sorted list of comma-separated values, which are updated whenever a row is added to the Decision Matrix Version. | Optional                                                                                 | 53.0              |
