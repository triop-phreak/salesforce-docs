---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1114129d3a31f6a0947dbaea66787ecc1e59de576b09d33129fd9dc8b6afbf1
title: Context Definition Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-reference.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37965d87fcd148819a52e8d3d71ae43cbb4f24d5ba66de369dd013c994725297
products:
  - Industry Solutions
---

# Context Definition Reference

Output representation of context definition reference.

| Property Name                    | Type   | Description                                                  | Filter Group and Version | Available Version |
| -------------------------------- | ------ | ------------------------------------------------------------ | ------------------------ | ----------------- |
| `contextDefinitionReferenceId`   | String | ID of the ContextDefinitionReference.                        | Small, 63.0              | 63.0              |
| `referenceContextDefinition`     | String | ID of the reference context definition.                      | Small, 63.0              | 63.0              |
| `inheritedFrom`                  | String | Represents inherited reference definition in the definition. | Small, 63.0              | 63.0              |
| `contextDefinition`              | String | ID or name of the current context defintion.                 | Small, 63.0              | 63.0              |
| `referenceContextDefinitionName` | String | Reference context definition name.                           | Small, 63.0              | 63.0              |
