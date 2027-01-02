---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 435d09f050a0e23ecf79b7d1faa543c020815db23191ee15c4004d114c004f62
title: ConnectApi.ComplianceJobStatusRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-compliance-job-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-compliance-job-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f43128415973b3fcc00c20acd1d8236dc1b8545cd09a7a9928b0f2410c41498f
products:
  - Industry Solutions
---

# ConnectApi.ComplianceJobStatusRepresentation

Output representation for job status response.

| Property Name                    | Type                                                                                                                                                                                                                                                  | Description                                                                     | Available Version |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------- |
| `compliance​ProcedureId`         | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                          | ID of the compliance procedure.                                                 | 65.0              |
| `compliance​Procedure​VersionId` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                          | ID of the compliance procedure version.                                         | 65.0              |
| `failed​EvaluationCount`         | [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)                                                                                                       | Number of evaluations that failed.                                              | 65.0              |
| `jobId`                          | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                          | Job ID that's associated with the async evaluation of the compliance procedure. | 65.0              |
| `results`                        | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[ConnectApi.ComplianceProcedureEvaluation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-compliance-procedure-evaluation-output.md)> | List of evaluation results for the compliance procedure.                        | 65.0              |
| `successful​EvaluationCount`     | [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)                                                                                                       | Number of evaluations that are successful.                                      | 65.0              |
| `total​EvaluationCount`          | [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)                                                                                                       | Total number of evaluations.                                                    | 65.0              |
