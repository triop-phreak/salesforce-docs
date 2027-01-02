---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0672492a0a03774344e25aec8537f55b2b070b07e5d3bc423433af9df51ff099
title: Integration Procedure Service Run
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-integration-procedure-service-run-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-service-run-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4af7d7c3bc7b2a1de23c739bace07f95d022df96ffc30a211ef9f97f76fdf66
products:
  - Industry Solutions
---

# Integration Procedure Service Run

Input representation of the details to execute an integration procedure from Apex.

## JSON Example



```nolang
{
  "input": {
    "inputs": [
      "{\"Name\": \"Get Account Details\"}"
    ]
  },
  "options": {
    "ignoreCache": false
  }
}
```

## Properties

| Name      | Type                                                                                                        | Description                                                               | Required or Optional | Available Version |
| --------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------- | ----------------- |
| `input`   | [Integration Procedure Service Run Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-service-run-input-list.md) | Details to execute the integration procedure.                             | Required             | 64.0              |
| `options` | [Integration Procedure Service Run Options](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-service-run-options.md)  | Optional parameters to refine the execution of the integration procedure. | Optional             | 64.0              |
