---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdd1aee5245d5223cb7fd34967ef9238fa17b010f1ecbe22ae582b072e6709bd
title: Use Agentforce Vibes to Build Custom Lightning Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-type-systems/lightning-types/guides/lightning-types-skills.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-skills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cea1dc653af09abfeebf5dc7017a427bdabac118bf99de24a02abdde4a9dcb8
products:
  - Salesforce Platform
---
# Use Agentforce Vibes to Build Custom Lightning Types

Agentforce Vibes includes a built-in AI Skill to help you generate custom Lightning type metadata bundles faster. When you enter a prompt, Agentforce Vibes uses this skill to draft your `schema.json` file. If you need to customize the default UI configuration, it can also draft `editor.json` and `renderer.json` files for your Lightning web components.

For full details on the specific instructions and capabilities of this skill, see the `platform-custom-lightning-type-generate` skill in the [Skills Library on GitHub](https://github.com/forcedotcom/sf-skills/tree/main/skills/platform-custom-lightning-type-generate).

## Supported Capabilities for the Lightning Types Skill

When you work with custom Lightning types, you can:

- **Generate full bundles**: Create custom Lightning types from natural language descriptions and output the complete bundle (`schema.json`, `editor.json`, and `renderer.json`).
- **Modify local files**: Update existing custom Lightning types in your local VS Code workspace.
- **Iterate in real-time**: Apply continuous, iterative updates to custom Lightning types created within your current active session.
- **Incorporate retrieved metadata**: Update custom Lightning types by using metadata you have manually retrieved and provided to the prompt (for example, via Salesforce CLI or Metadata API).

## Considerations for the Lightning Types Skill

This skill works with metadata you provide or files in your local workspace. It doesn’t scan your org automatically.

- **Provide exact type names**: The skill can’t identify custom Lightning types from descriptions such as 'the booking type.' Use the exact API name.
- **No org-wide discovery**: The skill can’t detect similar custom Lightning types or recommend them for reuse before you create them.
- **No bulk updates**: You can’t perform bulk updates across multiple custom Lightning types simultaneously.
- **No dependency mapping**: The skill can’t identify or update custom Lightning types based on reference or dependency relationships in your org.

## Sample Prompts

Before you begin, install the [Salesforce Extension Pack](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode) for Visual Studio Code (VS Code). Then open the Agentforce Vibes panel and enter natural language prompts to generate your bundle. For best results, start with an action verb and clearly describe the properties you need.

Examples:

- “Create a custom Lightning type for a hotel booking system.”
- “Create a custom Lightning type based on the Apex class `com.example.model.HotelModel`.”
- “Create a custom Lightning type to store user preferences by using the appropriate skill.”

Based on your prompt, Agentforce Vibes automatically loads the relevant Lightning Types skill to guide metadata and code generation. To verify which skills are active, click the **Skills** icon (⚖️) at the bottom of the Agentforce Vibes panel.

**See Also**

- [_Agentforce Vibes Developer Guide_: Set Up Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-setup.html)
- [Skills GitHub Repository](https://github.com/forcedotcom/afv-library)
- [_Agentforce Vibes Developer Guide_: Skills in Agentforce Vibes](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/skills.html)
