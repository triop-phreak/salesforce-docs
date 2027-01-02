---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b6d36f5f810f76626b6fa35d43bb26f519018ce71a4d13bf976227f52c0b4a3
title: Integration Procedure Service Run Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-integration-procedure-service-run-input-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-service-run-input-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 971e75cdca8b7547a7da01f7c360703d541927e4367a3fd06215a92491d348b6
products:
  - Industry Solutions
---

# Integration Procedure Service Run Input

Input representation of the list of custom data to execute an integration procedure from Apex.

## JSON Example



```nolang
{
  "inputs": [
    "{\"Name\": \"Get Account Details\"}"
  ]
}
```

## Properties

| Name     | Type     | Description                                                             | Required or Optional | Available Version |
| -------- | -------- | ----------------------------------------------------------------------- | -------------------- | ----------------- |
| `inputs` | String[] | List of configuration details for executing the integration procedures. | Required             | 64.0              |
