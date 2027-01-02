---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3072ba7349ef5aee4d7b08054c5a258db9773e1f4d2bb07e78dfef6af9c0883a
title: Context Definition Interface Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-interface-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3745ee787bfa115bc648c63c818ae747dcdd56d7635daf7023b8c583845a774
products:
  - Industry Solutions
---

# Context Definition Interface Metadata

Output representation of the metadata associated with the context definition interface.

## JSON Example



```nolang
{
  "contextDefinitionInterfaceMetadata": {
    "createdBy": "Automated Process",
    "createdDate": "2024-05-15T00:00:00.000Z",
    "description": "Test Interface",
    "developerName": "TestBaseInterface",
    "interfaceName": "TestBaseInterface",
    "lastModifiedBy": "Automated Process",
    "parentInterfaces": [
      "TestBaseInterface1"
    ],
    "version": "62.1"
  }
```

## Properties

| Property Name      | Type     | Description                                                                         | Filter Group and Version | Available Version |
| ------------------ | -------- | ----------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `createdBy`        | String   | User, system, or object that created the context definition interface.              | Small, 62.0              | 62.0              |
| `createdDate`      | String   | Date when the context definition interface was created.                             | Small, 62.0              | 62.0              |
| `description`      | String   | Description of the context definition interface.                                    | Small, 62.0              | 62.0              |
| `developerName`    | String   | Developer name of the context definition interface.                                 | Small, 62.0              | 62.0              |
| `interfaceName`    | String   | Title of the context definition interface.                                          | Small, 62.0              | 62.0              |
| `lastModifiedBy`   | String   | User, system, or object that last updated the context definition interface.         | Small, 62.0              | 62.0              |
| `parentInterfaces` | String[] | List of parent context definition interfaces that this interface is inherited from. | Small, 62.0              | 62.0              |
| `version`          | String   | Version number of the context definition interface.                                 | Small, 62.0              | 62.0              |
