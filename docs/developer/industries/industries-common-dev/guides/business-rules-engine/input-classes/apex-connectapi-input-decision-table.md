---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc647da15bbf0a5698457f9b6442a2f69f9c24d1b69ac690700c2d4608caaaaf
title: ConnectApi.DecisionTableInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/input-classes/apex-connectapi-input-decision-table.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-decision-table.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c63c557972054a091c934f8c31dfcf9ea4e929c6d8013096bcf4f23170a3dd29
products:
  - Industry Solutions
---

# ConnectApi.DecisionTableInput

Input representation of the decision table.

| Property          | Type                                                                                                                                                                                                                                             | Description                                                                                                         | Required or Optional | Available Version |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `conditions`      | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[`ConnectApi.​DecisionTableCondition`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-decision-table-condition-representatio.md)> | List of decision table conditions on which the decision table executes.                                             | Required             | 51.0              |
| `datasetLinkName` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                     | The API name of the dataset link provided as an input for the decision table execution.                             | Optional             | 51.0              |
| `options`         | [`ConnectApi.DecisionTableBulkLookupOptions`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-decision-table-bulk-lookup-options.md)                                                                                                                                       | Lookup options for a versioned CSV decision table. The API ignores these options for any other decision table type. | Optional             | 68.0              |
