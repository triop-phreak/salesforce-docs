---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69c751ea1fef6ae6ead0f7787cc76f71dbe7e0d3acebac06fd00b012f1f5e96a
title: Get Started with Custom Lightning Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/lightning-types/lightning-types-get-started.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f00db061991a2d2c314ee7b34d511451b7e3fd7020b03d7045ee1a1c720d957
products:
  - Agentforce
---
# Get Started with Custom Lightning Types

These resources are available to help you customize your agent’s interface.

| I want to...                                                                                                                                          | Recommended Content                                                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Build using the Setup UI**<br></br>Create and configure custom Lightning types directly in Setup.                                                   | [Create a Custom Lightning Type](https://help.salesforce.com/s/articleView?id=platform.lt_intro.htm&type=5)                                                                                                     |
| **Understand the architecture**<br></br>Learn the core concepts, file structure, and how schema projection works.                                     | [Core Concepts of Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-core.html)                                                                       |
| **Choose my approach**<br></br>Decide whether to use an Apex class or define a manual JSON schema.                                                    | [Categories of Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types.html#categories-of-custom-lightning-types)                                          |
| **Start building**<br></br>Create the definition by structuring the LightningTypeBundle metadata.                                                     | [Get Started with Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types.html)                                                                                   |
| **Build with AI**<br></br>Use the Lightning Types skill in Agentforce Vibes to generate schemas and UI configurations using natural language prompts. | [Use Agentforce Vibes to Build Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-skills.html)                                                        |
| **Customize the UI**<br></br>Build `editor.json` and `renderer.json` files to override the default interface with your own Lightning web components.  | [UI Configuration for Apex-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-apex.html#ui-configuration-for-apex-based-custom-lightning-types) |
| **Deploy and manage**<br><br>Deploy your custom Lightning types and Lightning web components using Metadata API or Salesforce CLI.                    | [LightningTypeBundle Metadata Type](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-core.html#lightningtypebundle-metadata-type)                                           |
| **Integrate and test**<br></br>Assign your custom Lightning type to an agent action, and verify the behavior in Agentforce Builder.                   | [Integrate a Custom Lightning Type with an Agent Action](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types-standard.md#integrate-a-custom-lightning-type-with-an-agent-action)                                                                  |

## Developer Resources

Use these resources to automate, deploy, and reference custom Lightning types.

**Metadata API and Deployment**

Use the LightningTypeBundle metadata type to define and deploy your custom Lightning types. Understand the required file structure, supported fields, and how to structure your `package.xml` manifest for deployment.

- _Metadata API Developer Guide_: [LightningTypeBundles](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_lightningtypebundle.htm)

**Standard Lightning Type References**

Review the keywords and default behaviors for the Salesforce types.

- _Lightning Types Developer Guide_: [Standard Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types/lightning-types-reference.html)

**Connect API**

Retrieve information about the types available in your org by using Connect REST API.

- _Connect REST API Developer Guide_: [Type System Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_type_system_resources.htm)

**Lightning Types Skill**

Accelerate development by using Agentforce Vibes to generate LightningTypeBundle metadata files through natural language prompts.

- _Lightning Types Developer Guide_: [Use Agentforce Vibes to Build Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-skills.html)

**See Also**

- [Get Started with Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types.html)
- [Apex-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-apex.html)
- [Salesforce Applications That You Can Override](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-core.html#salesforce-applications-that-you-can-override)
