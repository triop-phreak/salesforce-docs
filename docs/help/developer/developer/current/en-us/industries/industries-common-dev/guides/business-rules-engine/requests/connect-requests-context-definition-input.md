---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11b2f638fb0f1ba2097579daa6d34ec850e2de5fddd56fdb7a53a1b3333e3c6a
title: Context Definition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-context-definition-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-definition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0848318b0773ec2145cf4cd37d83fddb763752ae674c548e9f8456699c6a6ab
products:
  - Industry Solutions
---

# Context Definition Input

Input representation of the context definitions in an expression set.

## Root XML tag

`<ContextDefinitionInput>`

## JSON Example



```nolang

  "contextDefinitionList": {
      "contextDefinitions":[{
      "id":"11Oxx0000006PcLEAU"
      }]
  }
```

## Properties

| Name   | Type   | Description                               | Required or Optional | Available Version |
| ------ | ------ | ----------------------------------------- | -------------------- | ----------------- |
| `id`   | String | ID of the context definition.             | Required             | 58.0              |
| `name` | String | Developer name of the context definition. | Optional             | 58.0              |
