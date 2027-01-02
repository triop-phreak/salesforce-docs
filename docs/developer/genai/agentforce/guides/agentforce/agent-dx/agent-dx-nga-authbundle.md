---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c893fa6bebab300d34d2e3b7344cce47dfae6240e895ad2b59dca1f366dd25c
title: Generate an Authoring Bundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-nga-authbundle.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-authbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5be5bf5a0d56c4a13c88ca1231713a5719b3d8c8d76b1f9d3b8b42ad539085ae
products:
  - Agentforce
---
# Generate an Authoring Bundle

An important step in authoring an agent from scratch in your DX project is to generate its authoring bundle. An authoring bundle defines the blueprint for an agent. Specifically, authoring bundles are metadata types (named `AiAuthoringBundle`) that contain the agent's Agent Script file. The Agent Script file has the extension `.agent` and is written using the [Agent Script language](https://developer.salesforce.com/docs/ai/agentforce/agent-script/agent-script.md). See [Authoring Bundle Metadata](https://developer.salesforce.com/docs/ai/agentforce/references/agents-metadata-tooling/agents-metadatav67.html) for more details about this metadata type.

**tip:** Because an _agent_ is defined by its _authoring bundle_, this documentation and the Agentforce DX tools use the two terms interchangeably.

For example, the CLI command discussed in this topic uses the term _authoring bundle_, such as `agent generate authoring-bundle`. However, the equivalent VS Code command uses the term _agent_, such as **AFDX: Create Agent**.

While not required, you can first generate an agent spec YAML file which you can then specify when you generate an authoring bundle. Because the agent spec file contains your subagents, the generated Agent Script file in the authoring bundle is more customized for your new agent. If you don't use an agent spec file, then the generated authoring bundle contains the default Agent Script boilerplate. If you're just starting on your Agent Script journey, we recommend that you use the default boilerplate. But if you're more advanced, try generating and using an agent spec YAML first. See [Generate an Agent Spec File](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-generate-agent-spec.md).

After you finish generating the authoring bundle, the new `*.agent` file contains basic Agent Script code to get you started. If you specified an agent spec file, then some of the code is generated from its list of subagents.

The authoring bundle is generated in the `aiAuthoringBundles/<API-name>` directory of your package directory, such as `force-app/main/default/aiAuthoringBundles/My_Bundle`. The directory contains, for example, the `My_Bundle.agent` and `My_Bundle.bundle-meta.xml` files.

## Use VS Code to Generate an Authoring Bundle

1. In VS Code, open your Salesforce DX project and be sure you've authorized your development org.

1. From VS Code Command Palette, run the **AFDX: Create Agent** command.

   You can also run this command by right-clicking the `aiAuthoringBundles` directory in your package directory, as long it exists in your DX project. The Agentforce DX panel also has a **Create Agent** button.

1. Select the template used to generate the authoring bundle.

   - **Default template (Recommended)**: Starts with a basic boilerplate Agent Script file.
   - **From an agent spec YAML file (Advanced)**: This option shows up only if there's at least one agent spec YAML file in the `specs` directory in your DX project. If you select this option, you're then asked to select the specific agent spec YAML file you want to use.

1. Enter the name (label) of your new authoring bundle.

   You can use spaces in the name (label).

1. Enter the API name of the bundle. We recommend that you use the default that's displayed.

   The default value for the authoring bundle's API name is derived from the label. For example, if you entered `My Bundle` for the label, then its default API name is `My_Bundle`.

## Use a CLI Command to Generate an Authoring Bundle

1. In VS Code, open the integrated terminal. Be sure you've authorized your development org.

   You can also open a terminal (macOS/Linux) or command prompt (Windows) and change to your Salesforce DX project.

1. Run this command:

   ```bash
   sf agent generate authoring-bundle
   ```

1. Select the template used to generate the authoring bundle.

   - **Default template (Recommended)** : Starts with a basic boilerplate Agent Script file.
   - **From an agent spec YAML file (Advanced)** : This option shows up only if there's at least one agent spec YAML file (with a name that ends in `AgentSpec.yaml`) in the `specs` directory in your DX project. If you select this option, you're then asked to select the specific agent spec YAML file you want to use.

1. Enter the name (label) of your new authoring bundle.

   You can use spaces in the name (label).

1. Enter the API name of the bundle. We recommend that you use the default that's displayed.

   The default value for the authoring bundle's API name is derived from the label. For example, if you entered `My Bundle` for the label, then its default API name is `My_Bundle`.

You can specify many of the values with flags, such as `--spec`, `--name`, and `--api-name`. If you haven't set a default org in your project, use the `--target-org` flag to specify the org's username or alias. Use the `--no-spec` flag to skip prompting for a template and use the default boilerplate Agent Script file instead. For example:

```bash
sf agent generate authoring-bundle --no-spec --name "My Bundle" --api-name My_Bundle --target-org my-dev-org
```

## Next Step

- [Code Your Agent Using Its Script File](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-script.md)

## See Also

- [Set Up Your Development Environment for Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-set-up-env.md)
- [Generate an Agent Spec File](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-generate-agent-spec.md)
- [Agentforce Metadata Types](https://developer.salesforce.com/docs/ai/agentforce/references/agents-metadata-tooling/agents-metadatav67.html)
- [_Salesforce CLI Command Reference_: agent Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_agent_commands_unified.htm)
