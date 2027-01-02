---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 449e5c5ee078f4a8190d7ffcd1fcd14848ccf884febd6429e603f5e3a9e96811
title: ConnectApi.ComplianceProcedureBusinessContext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-compliance-procedure-business-context.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-compliance-procedure-business-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f40419705f94e25ddd92a02a08359bbf68023c73a8cbe2c6e687cb6ad038820f
products:
  - Industry Solutions
---

# ConnectApi.ComplianceProcedureBusinessContext

Input representation of a business context with the parameter name and value.

| Property     | Type                                                                                                                                         | Description                               | Required or Optional | Available Version |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------- | ----------------- |
| `paramName`  | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Name of the business context parameter.   | Required             | 65.0              |
| `paramValue` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Value for the business context parameter. | Required             | 65.0              |
