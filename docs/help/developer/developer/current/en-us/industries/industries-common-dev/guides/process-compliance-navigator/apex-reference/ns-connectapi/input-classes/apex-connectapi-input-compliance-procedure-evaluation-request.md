---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b16b458ae7b62b8fc2568e8ba0fa72ebd42ce14762b4f0f8367bc350391f2ed
title: ConnectApi.ComplianceProcedureEvaluationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-compliance-procedure-evaluation-request.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-compliance-procedure-evaluation-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d111724445ff7ec8f8b91986eb4b46c2c8e31ef6729d031e30ec0a2b98ae92a
products:
  - Industry Solutions
---

# ConnectApi.ComplianceProcedureEvaluationRequest

Input representation details of a compliance evaluation request.

| Property                     | Type                                                                                                                                                                                                                                                   | Description                                                     | Required or Optional | Available Version |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | -------------------- | ----------------- |
| `business​OperationsProcess` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                           | API name of the business operations process for the evaluation. | Optional             | 65.0              |
| `evaluations`                | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[ConnectApi.ComplianceProcedureEvaluationInfo](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-compliance-procedure-evaluation-info.md)> | List of business contexts to be evaluated.                      | Required             | 65.0              |

**See Also**

- [evaluateComplianceProcedureAsync(procedureName, evaluationInputs)](https://developer.salesforce.com/docs/industries/industries-common-dev/industriescompliance/apex-connectapi-industriescompliance-evaluatecomplianceprocedureasync.md)
