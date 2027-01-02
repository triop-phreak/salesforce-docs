---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cc366c2205cfccac58892752e7b6515653e793202d72feed11c204a53f41497
title: McpServerDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-mcpserverdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mcpserverdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1507e3c61af70c76fef0cb29dec654168dd21d1c96888319c889c7f6bed08519
products:
  - Salesforce Platform
---
# McpServerDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

McpServerDefinition components are stored in the **mcpServerDefinitions** directory. Files use the **.mcpServerDefinition** file extension.

## Fields

### description

- **Type:** string
- **Required:** Yes
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### prompts

- **Type:** [McpServerPromptDefinition[]](#mcpserverpromptdefinition-type)
- **Required:** No

### resources

- **Type:** [McpServerResourceDefinition[]](#mcpserverresourcedefinition-type)
- **Required:** No

### tools

- **Type:** [McpServerToolDefinition[]](#mcpservertooldefinition-type)
- **Required:** No

## McpServerPromptDefinition Type

### Fields

#### descriptionOverride

- **Type:** string
- **Required:** No

#### promptName

- **Type:** string
- **Required:** Yes

#### promptTemplateName

- **Type:** string
- **Required:** Yes

#### promptTitle

- **Type:** string
- **Required:** No

## McpServerResourceDefinition Type

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### resourceName

- **Type:** string
- **Required:** Yes

#### resourceTitle

- **Type:** string
- **Required:** No

#### resourceUri

- **Type:** string
- **Required:** Yes

## McpServerToolApiDefinition Type

### Fields

#### apiIdentifier

- **Type:** string
- **Required:** Yes

#### apiSource

- **Type:** ApiSource (enumeration of type string)
- **Required:** Yes

#### operation

- **Type:** string
- **Required:** Yes

## McpServerToolDefinition Type

### Fields

#### apiDefinition

- **Type:** [McpServerToolApiDefinition](#mcpservertoolapidefinition-type)
- **Required:** No

#### descriptionOverride

- **Type:** string
- **Required:** No

#### destructive

- **Type:** boolean
- **Required:** No

#### idempotent

- **Type:** boolean
- **Required:** No

#### openWorld

- **Type:** boolean
- **Required:** No

#### readOnly

- **Type:** boolean
- **Required:** No

#### returnDirect

- **Type:** boolean
- **Required:** No

#### toolName

- **Type:** string
- **Required:** Yes

#### toolTitle

- **Type:** string
- **Required:** No

#### uiResource

- **Type:** string
- **Required:** No

