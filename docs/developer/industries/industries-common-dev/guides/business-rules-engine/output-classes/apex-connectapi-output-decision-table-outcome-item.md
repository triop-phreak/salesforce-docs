---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bc69e4d65ab81bed1dc328b6911b77b3fb1dafd204d136454971a3479164c09
title: ConnectApi.DecisionTableOutcomeItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/output-classes/apex-connectapi-output-decision-table-outcome-item.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-decision-table-outcome-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dedb960cc6c82ea521969732f472d7c32a696f505f16b2f67c08384e8b03dbd3
products:
  - Industry Solutions
---

# ConnectApi.DecisionTableOutcomeItem

Output representation of the decision table outcome item.

| Property Name | Type                                                                                                                                                                                                                                                                                       | Description                                                                                                                                                                                                             | Available Version |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `values`      | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), Object> | The list of outcomes provided by the decision table. If the decision table is configured to sort outcomes based on an input field or the output field, then the outcomes are provided based on the selected sort order. | 51.0              |
