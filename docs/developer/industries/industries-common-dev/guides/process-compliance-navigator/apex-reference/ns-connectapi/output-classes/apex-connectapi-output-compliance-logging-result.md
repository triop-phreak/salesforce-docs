---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efe1cd721dab0577e31eb9762235a9e4f7bf1ff69a7add36f7721cb516a8e9d9
title: ConnectApi.ComplianceLoggingResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-compliance-logging-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-compliance-logging-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bab6b72afd54780ea41e095db4449560789333216401f21f089360e0a6537fa
products:
  - Industry Solutions
---

# ConnectApi.ComplianceLoggingResult

Output representation of a single compliance logging.

| Property Name    | Type    | Description                                                 | Available Version |
| ---------------- | ------- | ----------------------------------------------------------- | ----------------- |
| `errorMessage`   | String  | Brief description of the error.                             | 64.0              |
| `statusCode`     | Integer | Short string that identifies the compliance logging status. | 64.0              |
| `transactionKey` | String  | Transaction key to identify the log message.                | 64.0              |
