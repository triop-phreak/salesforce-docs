---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16ece1a5e1b785a5940d9262ad070bbd74ce715e6caca7e537b8a7ce2b50c16c
title: ConnectApi.PrivacyPolicyRunRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-privacy-policy-run-request-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-privacy-policy-run-request-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 589bfbb4b872199bfbb484d0656f53fd1d7ac4626614d494ff7ffdb3aa940c08
products:
  - Salesforce Platform
---

# ConnectApi.PrivacyPolicyRunRequest

Result of a run request for a Privacy Policy.

| Property Name  | Type    | Description                                                           | Available Version |
| -------------- | ------- | --------------------------------------------------------------------- | ----------------- |
| `errorMessage` | String  | The error message for the run request if it was unsuccessful.         | 67.0              |
| `jobId`        | String  | The resulting ID of the policy job if the run request was successful. | 67.0              |
| `success`      | Boolean | Whether the run request was successful or not.                        | 67.0              |
