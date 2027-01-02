---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dccc32fa7e10edfe4c635ce0a920cfbdc027ef14a463c99fe682fab99dc34999
title: ExtlClntAppOauthSecuritySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlclntappoauthsecuritysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlclntappoauthsecuritysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19cc146c3c61163501dc128153cd4972bdd9b78078b26208755edd46ce06978a
products:
  - Salesforce Platform
---
# ExtlClntAppOauthSecuritySettings

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### ExternalClientApplicationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ExternalClientApplication
- **Relationship type:** relationship
- **Refers to:** [ExternalClientApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalclientapplication.html)

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the External Client App OAuth Security Settings.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label for this External Client App OAuth Security Settings value. This display value is the internal label that doesn't get translated.

### TlsClientAuthCertParamType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### TlsClientAuthCertParamValue

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

