---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f019b1376ca88df83a4803251ba6fc18e3d1d0ded186126790f690a2556e41b
title: IndustriesCompliance Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/industriescompliance/apex-connectapi-industriescompliance-static-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23fc703900309b957a97141d9897f4397833cd3bc56d9bcca1d9e819ccbfc1f8
products:
  - Industry Solutions
---

# IndustriesCompliance Class

Evaluate a compliance procedure with a business context by using the IndustriesCompliance class.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_connect_api.htm#apex_classes_connect_api)

- **[IndustriesCompliance Methods](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-methods.md)**

  These methods are for `IndustriesCompliance`. All methods are static.

- **[bulkUpdateClauseVersions(bulkUpdateInputs)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-bulkupdateclauseversions.md)**

  Asynchronously bulk update the status of all clause versions for the specified regulation version or policy version.

- **[evaluateComplianceProcedureAsync(procedureName, evaluationInputs)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-evaluatecomplianceprocedureasync.md)**

  Asynchronously evaluate a compliance procedure with the business context.

- **[evaluateComplianceProcedure(evaluationInputs, procedureName)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-evaluatecomplianceprocedure.md)**

  Evaluate a compliance procedure with a business context.

- **[getComplianceJobResults(jobId, pageSize, offset)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-getcompliancejobresults.md)**

  Get the compliance job results for a specific job.

- **[logComplianceEvaluations(loggingInputs)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-logcomplianceevaluations.md)**

  Log compliance check events for control. This API supports a maximum number of 25 logs per request. You can make up to 200,000 audit log API calls per year.
