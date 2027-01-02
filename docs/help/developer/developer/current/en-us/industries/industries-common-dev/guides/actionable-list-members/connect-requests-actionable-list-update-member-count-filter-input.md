---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e48b1e63e4a37dce7bce9f5746649a1e74d297844ad0254dc441fa81209ad750
title: Actionable List Update Member Count Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-actionable-list-update-member-count-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-update-member-count-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c012adb3b73140d96fa972fcefa233f6496a6b7f6cc7fc4f7a6081b937cc39d
products:
  - Industry Solutions
---

# Actionable List Update Member Count Filter Input

Actionable List Member Count input for one filter.

## JSON Example



```nolang
{
  "fieldName": "ObjectName",
  "operator": "equals",
  "value": "Account",
  "index": 1
}
```

## Properties

| Name        | Type   | Description                                                                                                                                                                                                    | Required or Optional               | Available Version |
| ----------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ----------------- |
| `fieldName` | String | API Name of the field used in the filter.                                                                                                                                                                      | Required if `filters` is specified | 59.0              |
| `index`     | String | Integer that represents this filter in the `filterLogic`.                                                                                                                                                      | Required if `filters` is specified | 59.0              |
| `operator`  | String | The operator used in the filter. Valid values are:<ul><li>`Equals`</li><li>`Not equals`</li><li>`Less than`</li><li>`Less or equal`</li><li>`Greater than`</li><li>`Greater or equal`</li><li>`Like`</li></ul> | Required if `filters` is specified | 59.0              |
| `value`     | String | Value of the field used in the filter.                                                                                                                                                                         | Required if `filters` is specified | 59.0              |
