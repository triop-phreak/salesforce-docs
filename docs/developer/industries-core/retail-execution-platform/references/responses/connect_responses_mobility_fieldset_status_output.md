---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1261378041c52fb0b34d50f303b99c9e9949dded7d4d499649f61879a556fd93
title: Mobility FieldSet Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_mobility_fieldset_status_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_mobility_fieldset_status_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c128dc9a78aee28df01257cd85127f76d20b22ef6af3df1fe367510c7c82657
products:
  - Consumer Goods
---
# Mobility FieldSet Status

Output representation of the Retail Mobility FieldSet deployment status.

## JSON Example

```
{
  "deployedVersion": "66.0",
  "availableVersion": "67.0",
  "isLastDeploymentPartial": false
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`deployedVersion`|String|Represents the version of the RetailMobilityRelevant FieldSets configuration deployed. The value is Null if RetailMobilityRelevant FieldSets configuration is not deployed.|68.0|
|`availableVersion`|String|Represents the latest version of the RetailMobilityRelevant FieldSets configuration available in a release.|68.0|
|`isLastDeploymentPartial`|Boolean|Indicates whether the last deployment was partial (true) or not (false). A partial deployment means some objects or fields were ignored because they were not accessible.|68.0|
