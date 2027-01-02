---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 324762cc24293933505a824cd1ac902c22504c3bba9b835c2a1c52b060375ad9
title: ExtlClntAppPlcyCnfg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlclntappplcycnfg.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlclntappplcycnfg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d2672fd63a646dca0ee90f904c1aff8596e38f136ff6d6bed5e46a8de44fc45
products:
  - Salesforce Platform
---
# ExtlClntAppPlcyCnfg

For internal use only.

## Version

Introduced in API version 60.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### AttestPluginStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0

### CanvasPluginStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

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

### IsEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the External Client App Policy Configuration.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label for this External Client App Policy Configuration value. This display value is the internal label that doesn't get translated.

### MobilePluginStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0

### NotifPluginStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0

### OauthPluginStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### PushPluginStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0

### SamlPluginStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 63.0

### StartPage

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0

### StartUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

