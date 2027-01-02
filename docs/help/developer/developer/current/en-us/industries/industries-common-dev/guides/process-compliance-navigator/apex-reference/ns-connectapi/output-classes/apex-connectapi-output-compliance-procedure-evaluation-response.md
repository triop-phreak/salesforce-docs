---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7828f27b825112472fc586898b58a81cb31ae633156ac5746c8735ed85a3fbb5
title: ConnectApi.ComplianceProcedureEvaluationResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-compliance-procedure-evaluation-response.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-compliance-procedure-evaluation-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c45611ddd2666a597a5b11bb453a8d68c5ccdb378574bdcc95440cae87353240
products:
  - Industry Solutions
---

# ConnectApi.ComplianceProcedureEvaluationResponse

Compliance procedure evaluation result.

| Property Name                  | Type                                                                                                                | Description                            | Available Version |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ----------------- |
| `complianceProcedureId`        | String                                                                                                              | ID of the compliance procedure.        | 65.0              |
| `complianceProcedureVersionId` | String                                                                                                              | ID of the compliance procedure version | 65.0              |
| `evaluations`                  | List\<[ConnectApi.ComplianceProcedureEvaluation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-compliance-procedure-evaluation-output.md)> | List of compliance evaluations.        | 65.0              |
