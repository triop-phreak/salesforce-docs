---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 007d1ae9d0768d9d690ba52c08c3f2df146dac35f54a5247740f0ce8de336339
title: Retrieve and Deploy Agent Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-retrieve-deploy.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-retrieve-deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2f6b002283531d1a5fcde918f2256eb04043c25a1f5d1e8f192e2ed11282222
products:
  - Agentforce
---
# Retrieve and Deploy Agent Metadata

Agents are made of metadata, just like any other Salesforce customization. So you use the standard Salesforce CLI `project retrieve` and `project deploy` commands, or their VS Code equivalents, to move agents between your Salesforce DX project and your orgs. This approach lets you store your agents in source control, review changes before you deploy them, and promote agents through your environments the same way that you promote the rest of your app.

How you retrieve and deploy depends on what you're trying to do.

| If you want to...                                                                                                 | See                                                                       |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Keep your development org and your DX project in sync while you build an agent, using pro-code or low-code tools. | [Synchronize Your Org with Your DX Project](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-synch.md)            |
| Move a finished agent from one org to another, such as from a sandbox to production.                              | [Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/deploy-metadata/agent-dx-deploy-metadata.md) |

## See Also

- [_Salesforce CLI Command Reference_: project Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm)
- [Agentforce Metadata Types](https://developer.salesforce.com/docs/ai/agentforce/references/agents-metadata-tooling/agents-metadata.html)
- [Publish an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-publish.md)
