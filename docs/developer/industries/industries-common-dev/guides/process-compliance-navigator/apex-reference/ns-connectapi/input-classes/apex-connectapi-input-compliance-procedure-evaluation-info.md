---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 671642631f4192e28a143386345115506d1633b436240dc06a178c31ab6c0001
title: ConnectApi.ComplianceProcedureEvaluationInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-compliance-procedure-evaluation-info.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-compliance-procedure-evaluation-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39f0bf3150d26423eff42db2977e459e275e15beca7d5a6a9039f0da37df9a53
products:
  - Industry Solutions
---

# ConnectApi.ComplianceProcedureEvaluationInfo

Input representation for evaluating a compliance procedure.

| Property          | Type                                                                                                                                                                                                                                                     | Description                                                                                                     | Required or Optional | Available Version |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `businessContext` | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[ConnectApi.ComplianceProcedureBusinessContext](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-compliance-procedure-business-context.md)> | List of parameter names and parameter values that match the validation procedure parameters.                    | Required             | 65.0              |
| `inContextOf`     | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                             | User provided key to store logs.                                                                                | Required             | 65.0              |
| `transactionKey`  | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                             | User provided transaction key for logging and tracking procedure evaluations originating from external systems. | Optional             | 65.0              |
