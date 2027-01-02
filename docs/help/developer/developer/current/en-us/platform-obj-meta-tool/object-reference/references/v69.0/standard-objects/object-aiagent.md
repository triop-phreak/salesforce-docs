---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f2da42664d81f51e27396862e5221f306d2fb7a06c259d2121af4e396cf82d5
title: AiAgent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aiagent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiagent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: facbb871e56c53e219994f04f37eb58982454ed60bd69de46479d9704a2439ad
products:
  - Salesforce Platform
---

# AiAgent

Represents a configured AI agent that automates interactions or tasks. Stores the agent's type, provider, capabilities, skills, label, developer name, description, language, status, and optional external name and URL.

## Version

Introduced in API version 65.0.

## Supported Calls

`delete()`, `describeSObjects()`, `retrieve()`

## Fields

### AgentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0
- **Description:** Specifies the type of AI agent. The type determines how the agent operates and which tasks it performs.

### Capabilities

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Describes what the AI agent can do within its operational context.

### Definition

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Identifies the configuration or template that the AI agent is based on.

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Free-text description of the AI agent's purpose and behavior for administrators and users.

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

### ExternalName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The name that identifies the AI agent in external systems or integrations. This name can differ from the internal record name.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the AI Agent.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label for this AI Agent value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### Provider

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Identifies the provider that supplies the AI agent's underlying model or service.

### Skills

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Describes the skills assigned to the AI agent. Skills are discrete competencies that the agent applies to tasks.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the current lifecycle or operational state of the AI agent record.

### Url

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A URL for the AI agent, such as an endpoint or a reference link for the agent's configuration or external service.

