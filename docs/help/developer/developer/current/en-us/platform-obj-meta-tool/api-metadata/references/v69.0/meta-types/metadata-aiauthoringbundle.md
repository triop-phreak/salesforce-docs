---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8b00fb9c6d80395f6903af987d1404faa2e28e1575dd40f2943f5e28a78894b
title: AiAuthoringBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aiauthoringbundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiauthoringbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36638d9863eaa6e2413c376eaeb14b02f17eb815d426c61d048159633fd5923c
products:
  - Salesforce Platform
---

# AiAuthoringBundle

Represents an AI authoring bundle, which is a container for AI-related authoring content. For example, an AI authoring bundle for an Agentforce agent contains an Agent Script file and the associated metadata content.

AiAuthoringBundle packages and manages AI authoring artifacts with version control features. This metadata type provides a structured way to organize, version, and target AI-related content within your Salesforce org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Directory Structure

AiAuthoringBundle agents are stored in an `aiAuthoringBundles` folder with a specific structure. Here’s an example of the structure.

```
+--aiAuthoringBundles
 +--my_service_agent (1)
 +--my_service_agent.agent (2)
 +--my_service_agent.bundle-meta.xml (3)
 +--my_employee_agent (1)
 +--my_employee_agent.agent (2)
 +--my_employee_agent.bundle-meta.xml (3)
```

The bundle includes the following resources:

- A folder (1) for each agent. If the folder suffix contains an underscore followed by a number (for example, `my_service_agent_5`), that number indicates the agent version. If there isn't a number in the suffix, the agent definition applies to the latest version of the agent.
- Each agent folder contains a file that defines the agent (2). For example, this file can be an Agent Script definition. See [Agent Script in the Agentforce Developer Guide](https://developer.salesforce.com/docs/einstein/genai/guide/get-started.html) for details.
- Each agent folder contains the metadata associated with the agent (3). Be sure to review the description for the `target` field to understand how to distinguish committed agent versions from uncommitted versions.

## Version

Introduced in API version 65.0.

## Fields

### bundleType

- **Type:** AiAuthoringBundleType
- **Required:** Yes
- **Description:** Specifies the type or category of the AI authoring bundle, indicating the kind of AI authoring content contained within the bundle. Currently, this value must be `AGENT`, which represents an Agent Script agent. See [Agent Script in the Agentforce Developer Guide](https://developer.salesforce.com/docs/einstein/genai/guide/get-started.html) for details.

### target

- **Type:** string
- **Required:** No
- **Description:** Specifies the context or destination for the AI authoring bundle, defining how the bundle content should be applied or deployed.

To commit an agent version, Agentforce agents must specify the `developerName` for the [Bot](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-bot.md) and [BotVersion](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-botversion.md) components, separated by a period: `{Bot}.{BotVersion}`. For example, `Agentforce_Service_Agent.v2`. These two components tie the AI authoring bundle to a specific agent and a specific agent version.

This field is automatically populated when you publish an agent with [Agentforce DX](https://developer.salesforce.com/docs/einstein/genai/guide/agent-dx.html). Publishing an agent with this field present is the equivalent to committing the agent in Agentforce Builder with the **Commit Version** button.

If you want to deploy an agent to your org in draft state, omit this field.

### versionDescription

- **Type:** string
- **Required:** No
- **Description:** Provides a human-readable description of the bundle version, documenting what changes or features are included in this version of the AI authoring bundle.

### versionTag

- **Type:** string
- **Required:** No
- **Description:** Defines a version identifier or tag for the AI authoring bundle. This value can be used for version tracking and management of different bundle iterations.

## Declarative Metadata Sample Definition

The following `package.xml` file is an example of an AiAuthoringBundle component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>New_Agent</members>
        <name>AiAuthoringBundle</name>
    </types>
    <version>65.0</version>
</Package>
```

In the `.zip` file for this bundle, each agent is nested in the `aiAuthoringBundles` folder. This example shows the directory structure in the `.zip` file for an agent named `New_Agent`. Each agent bundle folder must contain an agent file and a metadata file.

```
+--aiAuthoringBundles
    +--New_Agent
        +--New_Agent.agent
        +--New_Agent.bundle-meta.xml
```

To see an example of an Agent Script agent file, see [Agent Script in the Agentforce Developer Guide](https://developer.salesforce.com/docs/einstein/genai/guide/get-started.html).

This example shows the metadata XML for the agent in the file `New_Agent.bundle-meta.xml`. The example commits the agent version because it contains a `target` value. Uncommitted versions don't contain this field.

```
<?xml version="1.0" encoding="UTF-8"?>
<AiAuthoringBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <bundleType>AGENT</bundleType>
    <target>Agentforce_Service_Agent.v2</target>
    <versionTag>DF 2026.3</versionTag>
</AiAuthoringBundle>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

