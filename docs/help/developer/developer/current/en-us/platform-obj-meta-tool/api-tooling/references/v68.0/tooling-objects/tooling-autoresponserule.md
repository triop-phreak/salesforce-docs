---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc7ac99564d3a29933b614cf2f5da6d82f05630741d16c3a57a41210f81679f2
title: AutoResponseRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-autoresponserule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-autoresponserule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52540e11af5efe2e12fda51f74b4ac76d90d7ff371b68297b4dbbe2a392814fd
products:
  - Salesforce Platform
---
# AutoResponseRule

Specifies whether the autoresponse rule is active (`true`).

## Version

Introduced in API version 33.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### Active

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 33.0
- **Description:** If `true`, the autoresponse rule is active.
- **Default value:** false

### EntityDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 33.0
- **Description:** Represents the object associated with this autoresponse rule.

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 33.0
- **Description:** Represents the name of the autoresponse rule.

## Usage

Use this object to query whether an autoresponse rule is active.

```
SELECT Name, Active
FROM AutoResponseRule
```

More information about the autoresponse rule is available by querying the metadata type AutoResponseRules.

