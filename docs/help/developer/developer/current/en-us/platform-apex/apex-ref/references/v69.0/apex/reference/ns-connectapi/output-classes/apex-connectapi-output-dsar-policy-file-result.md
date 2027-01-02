---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1995d683edad10d244ebfe612eb33e63e2553009ab1e194352a81c842716fcc
title: ConnectApi.DsarPolicyFileResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-dsar-policy-file-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dsar-policy-file-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3d303b4054df21471545fc6f4678cf7622757aa5b5e74c9ef0b6db0c04e581e
products:
  - Salesforce Platform
---

# ConnectApi.DsarPolicyFileResult

DSAR policy file result.

| Property Name      | Type   | Description                                                         | Available Version |
| ------------------ | ------ | ------------------------------------------------------------------- | ----------------- |
| `policyFileId`     | String | ID of the generated policy file (poll handle for the async export). | 67.0              |
| `policyFileStatus` | String | Status of the policy file (e.g. "In Progress").                     | 67.0              |
| `policyFileUrl`    | String | Download URL for the policy file.                                   | 67.0              |
