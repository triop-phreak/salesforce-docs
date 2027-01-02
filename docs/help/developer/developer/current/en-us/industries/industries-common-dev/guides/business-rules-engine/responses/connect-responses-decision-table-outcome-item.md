---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61fd78dab1fdabf5aeed329f9b5b26c0693e18f70fe60bdaeda4da07315e3e69
title: Decision Table Outcome Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-outcome-item.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-outcome-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcfc05046002de20a74ee6ccd7e9e57b2cad164d21888adcef1416065c1e3c24
products:
  - Industry Solutions
---

# Decision Table Outcome Item

Output representation of the decision table outcome item.

| Property Name | Type                 | Description                                                                                                                                                                                                             | Filter Group and Version | Available Version |
| ------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `values`      | Map\<String, Object> | The list of outcomes provided by the decision table. If the decision table is configured to sort outcomes based on an input field or the output field, then the outcomes are provided based on the selected sort order. | Small, 55.0              | 55.0              |
