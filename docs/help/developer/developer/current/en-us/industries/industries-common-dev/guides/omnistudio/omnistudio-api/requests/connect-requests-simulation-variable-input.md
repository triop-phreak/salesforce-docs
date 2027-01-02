---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56fc70a6ff92e979eebb857beb1065d209b8706261b9434727f3d77819012560
title: Simulation Variable Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-simulation-variable-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-simulation-variable-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44282ca0c284cb72c9a07692ba4615d492174488a23dadb972664b195db5809e
products:
  - Industry Solutions
---



# Simulation Variable Input

Input information of the input variable and its value.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

## Properties

| Name       | Type   | Description                                                                                                                                                               | Required or Optional | Available Version |
| ---------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `datatype` | String | The data type of the variable.<br>Possible values are:<br><ul><li>`Boolean`</li><li>`Currency`</li><li>`Date`</li><li>`Number`</li><li>`Percent`</li><li>`Text`</li></ul> | Required             | 53.0              |
| `name`     | String | The name of the variable.                                                                                                                                                 | Required             | 53.0              |
| `value`    | String | The value of the variable.                                                                                                                                                | Required             | 53.0              |
