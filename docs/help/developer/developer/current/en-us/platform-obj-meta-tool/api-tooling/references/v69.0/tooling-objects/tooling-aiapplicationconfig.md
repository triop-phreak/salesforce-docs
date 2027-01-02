---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6b2a836bafd05083009cefd579d05d5cbe3f2356b73400176c36dca46763fd9
title: AIApplicationConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-aiapplicationconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-aiapplicationconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2fca3ca127f9a4af51b3bf5ec2faa32380ed72e6dd389bd5f50ce14b7cfe0fe
products:
  - Salesforce Platform
---
# AIApplicationConfig

## Version

Introduced in API version 48.0.

## Fields

### ApplicationId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name for the AIApplicationConfig object.

### FullName

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The internal name of the object. White spaces and special characters are escaped for validity. The name must:
- Contain characters, letters, or the underscore (_) character
- Must start with a letter
- Can't end with an underscore
- Can't contain two consecutive underscore characters.
Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IsInsightReasonEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### Language

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The language of the AIApplicationConfig.

### ManageableState

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Label for the AIApplicationConfig. In the UI, this field is MasterLabel.

### Metadata

- **Type:** complexvaluetype
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** AIApplicationConfig metadata. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation.
The namespace prefix can have one of the following values:
- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### Rank

- **Type:** integer
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### ScoringMode

- **Type:** staticenum
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

