---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cb4ae33e42553088d20c89783d2ae1f42cfa6e7a9a7e4bd2b22f75242290bfd
title: AiAgentBundleAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aiagentbundleassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiagentbundleassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8d03565715b65e8c7eb20c6c880b04f36b7f56fabc130bffabebf14d0502d9f
products:
  - Salesforce Platform
---

# AiAgentBundleAssignment

Represents an assignment that associates an AI agent with a bundle. Specifies the agent type and the visibility of the assignment.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### agent

- **Type:** string
- **Required:** Yes
- **Description:** The unique name of the agent to which the bundle is assigned.

### agentType

- **Type:** string
- **Required:** Yes
- **Description:** The type of the agent referenced in this assignment.

### bundle

- **Type:** string
- **Required:** Yes
- **Description:** The unique name of the bundle assigned to the agent.

### isPublic

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the bundle assignment is publicly accessible (true) or restricted (false). The default value is `false`.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyAiAgentBundleAssignment.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<AiAgentBundleAssignment xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyAiAgentBundleAssignment</fullName>
    <agent>Agent</agent>
    <agentType>AgentType</agentType>
    <bundle>Bundle</bundle>
    <isPublic>false</isPublic> 
</AiAgentBundleAssignment>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>AiAgentBundleAssignment</name>
    </types>
    <version>69.0</version>
</Package>
```

