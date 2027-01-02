---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e7525ee9506888ddccf7a4faadcf91a29b9eb3fa179bd9a50d8dfeeb1b25da0
title: ConnectApi.DecisionTableOutcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/output-classes/apex-connectapi-output-decision-table-outcome.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-decision-table-outcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03e9796ddc7d20bd2fe7ae099e150d13e37dc1733e1f719b5867260f5b8f4a78
products:
  - Industry Solutions
---

# ConnectApi.DecisionTableOutcome

Output representation of the decision table execution.

| Property Name   | Type                                                                                                                                                                                                                                     | Description                                                                                                                                                                                                                            | Available Version |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `errorCode`     | [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)                                                                                          | The error code if transaction fails for any reason.                                                                                                                                                                                    | 51.0              |
| `errorMessage`  | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                             | The error message if transaction fails for any reason.                                                                                                                                                                                 | 51.0              |
| `outcomeList`   | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[`ConnectApi.​DecisionTableOutcomeItem`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-decision-table-outcome-item.md)> | The outcome list that stores two or more outcomes provided by the decision table.<br>Note: A decision table that is invoked by the Decision Table custom invocable action can provide up to 50 outcomes.                               | 51.0              |
| `outcomeType`   | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                             | The outcome type after the request is successful. Valid values are:<ul><li>`MultipleMatch`—Outcome returns multiple matches.</li><li>`NoMatch`—Outcome returns no match.</li><li>`SingleMatch`—Outcome returns single match.</li></ul> | 51.0              |
| `successStatus` | [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)                                                                                          | Indicates the status of the decision table execution.                                                                                                                                                                                  | 51.0              |
