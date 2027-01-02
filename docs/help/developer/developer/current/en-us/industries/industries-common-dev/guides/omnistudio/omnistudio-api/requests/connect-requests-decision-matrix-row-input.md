---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92ed914a70d6a3e2396b8b2d5ace80bdd533153ac98512b72310e81f8be00024
title: Decision Matrix Row Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-decision-matrix-row-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-row-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 504d744613911ab14b06e98ecf146c388b01978929de5a323b2f5527b2da16b1
products:
  - Industry Solutions
---

# Decision Matrix Row Input

Input representation of the information required to add, update, or delete rows in a decision matrix version.

## Properties

| Name      | Type                 | Description                                                                                                         | Required or Optional                                                                          | Available Version |
| --------- | -------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ----------------- |
| `action`  | String               | Type of action you want to perform on a row.<br>Possible values are:<br><ul><li>`delete`</li><li>`update`</li></ul> | Required<br>Note: Leave this field blank if you’re adding a row in a decision matrix version. | 53.0              |
| `id`      | String               | The ID of the row record to be updated or deleted.                                                                  | Required<br>Note: Leave this field blank if you’re adding a row to a decision matrix version. | 53.0              |
| `name`    | String               | Name of the row.                                                                                                    | Optional                                                                                      | 53.0              |
| `rowData` | Map\<String, Object> | The key-value pair for the row. All column values are required for update and delete operations.                    | Required                                                                                      | 53.0              |
