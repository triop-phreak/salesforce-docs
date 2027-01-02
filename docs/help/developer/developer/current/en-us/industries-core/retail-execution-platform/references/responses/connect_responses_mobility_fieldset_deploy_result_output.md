---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94be6f9fbbba6512ba988aa18fc4e23b5e594e70b663fafafaaba6bd857132c7
title: Mobility FieldSet Deploy Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_mobility_fieldset_deploy_result_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_mobility_fieldset_deploy_result_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c638a4d73a05e95cf7a233b3f4e4ff9a8d2f8f499b38a8cf5dde43d85570780a
products:
  - Consumer Goods
---
# Mobility FieldSet Deploy Result

Output representation of the RetailMobilityRelevant FieldSet deployment result.

## JSON Example

```
{
  "fromVersion": "66.0",
  "toVersion": "68.0",
  "objectsWithNewFieldSets": [
    "Visit"
  ],
  "objectsWithUpgradedFieldSets": [
    "RetailVisitKpi"
  ],
  "objectsNotAccessibleAndIgnored": [],
  "fieldsNotAccessibleAndIgnoredByObject": {}
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fromVersion`|String|Specifies the FieldSet version available before the deployment. The value is Null for the first deployment.|68.0|
|`toVersion`|String|Specifies the deployed FieldSet version.|68.0|
|`objectsWithNewFieldSets`|String[]|Specifies the API names of objects for which a RetailMobilityRelevant FieldSet was created initially.|68.0|
|`objectsWithUpgradedFieldSets`|[Mobility FieldSet Object Update Result](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_mobility_fieldset_object_update_result.md)[]|Specifies the objects whose existing RetailMobilityRelevant FieldSet received an upgrade with additional fields.|68.0|
|`objectsNotAccessibleAndIgnored`|String[]|Specifies the list of API names of objects that were ignored due to access constraints.|68.0|
|`fieldsNotAccessibleAndIgnoredByObject`|[Mobility FieldSet Fields Not Accessible and Ignored Result](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_mobility_fieldset_fields_ignored_result.md)[]|Specifies the list of field API names by objects that were ignored due to access constraints.|68.0|
