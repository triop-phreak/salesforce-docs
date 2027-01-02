---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1b5393d6aeb84a260b8e2f8a451275ea00421a4ec2b958b428da8ff71e78e93
title: ConnectApi.ComplianceControlEvaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-compliance-control-evaluation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-compliance-control-evaluation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba851cf0e7df5ab96b29d07c337760470bcab2f2627f558d1f1f4e09197970b4
products:
  - Industry Solutions
---

# ConnectApi.ComplianceControlEvaluation

Output representation for the details of a compliance control evaluation.

| Property Name                 | Type                                                                                                                                            | Description                                                                                               | Available Version |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------- |
| `compliance​ControlId`        | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)    | ID of the compliance control.                                                                             | 65.0              |
| `complianceControl​VersionId` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)    | ID of the compliance control version.                                                                     | 65.0              |
| `compliance​Message`          | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)    | Reason a control passes or fails a compliance check.                                                      | 65.0              |
| `errorId`                     | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)    | ID of the error that's associated with the compliance control during evaluation.                          | 65.0              |
| `errorMessage`                | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)    | Message for the error that's associated with the compliance control during evaluation.                    | 65.0              |
| `isCompliant`                 | [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean) | Indicates whether the control has passed the compliance check (`true`) or not (`false`).                  | 65.0              |
| `status`                      | `ConnectApi.​ComplianceControl​Evaluation​StatusEnum`                                                                                           | Compliance control status. Valid values are:<ul><li>`Error`</li><li>`Skipped`</li><li>`Success`</li></ul> | 65.0              |
