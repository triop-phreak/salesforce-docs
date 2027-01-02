---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 706fd77dc8236d7076724a2710d6d270fec49880b0c9a7276d64cd84ea2e85df
title: ConnectApi.ComplianceProcedureEvaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-compliance-procedure-evaluation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-compliance-procedure-evaluation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86ecbc677b80df77826aaa9a28a1ff89ca1fbdd9455313b7af3541c606bd22d8
products:
  - Industry Solutions
---

# ConnectApi.ComplianceProcedureEvaluation

Represents a Single Compliance Procedure Evaluation result

| Property Name    | Type                                                                                                                                                                                                                                               | Description                                                                                     | Available Version |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------- |
| `controls`       | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[ConnectApi.Compliance​ControlEvaluation>](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-compliance-control-evaluation-output.md) | Details of the compliance control evaluation results.                                           | 65.0              |
| `errorId`        | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                       | ID for the error that occurs when compliance evaluation fails.                                  | 65.0              |
| `errorMessage`   | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                       | Messages for the error that occurs when compliance evaluation fails.                            | 65.0              |
| `isCompliant`    | [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)                                                                                                    | Indicates whether the compliance check has passed (`true`) or not (`false`).                    | 65.0              |
| `status`         | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                       | Processing status of compliance check. Valid values are:<ul><li>Error</li><li>Success</li></ul> | 65.0              |
| `transactionId`  | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                       | Transaction ID that's generated during the API call.                                            | 65.0              |
| `transactionKey` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                       | Transaction key for the evaluation request that's specified during the API call.                | 65.0              |
