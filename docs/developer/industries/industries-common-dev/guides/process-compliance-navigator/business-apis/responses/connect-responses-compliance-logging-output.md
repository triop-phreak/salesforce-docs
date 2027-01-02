---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a80a577244c97c3d2261c2275deccbc94fe2c7ef372a8924a4736c9c773a68ee
title: Compliance Logging Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-compliance-logging-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-logging-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3f85a0082a39a0aa8150c713d4bda0437e740dd83c170ae8e7e9ee9fa2c81e5
products:
  - Industry Solutions
---

# Compliance Logging Result

Output representation of a single compliance logging.

| Property Name    | Type    | Description                                                 | Filter Group and Version | Available Version |
| ---------------- | ------- | ----------------------------------------------------------- | ------------------------ | ----------------- |
| `errorMessage`   | String  | Brief description of the error.                             | Big, 63.0                | 63.0              |
| `statusCode`     | Integer | Short string that identifies the compliance logging status. | Big, 63.0                | 63.0              |
| `transactionKey` | String  | Transaction key to identify the log message.                | Big, 63.0                | 63.0              |
