---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f00d7f42ed3f75bd1902a03292e83312ca72b55a7e4241bd8c1338b535d4fa0
title: Example - Configure String Replacement for Agent Username
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/deploy-metadata/string-replace-example.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/string-replace-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed052d382476d6955e67507986feeccb69b0c106f6a8257ef31aa31622f095af
products:
  - Agentforce
---
# Example - Configure String Replacement for Agent Username

This example shows you one way to use [string replacement](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_string_replace.htm) to update the agent's username during deployment. This method works with committed and uncommitted agents.

In this example, we:

- Specify the string to replace as `digitalagent.00dob000002dgxhf324f6b53d31@salesforce.com`.
- Specify that the environment variable `TARGET_AGENT_USER` will hold the new username.
- Pass the new username on the command line, rather than setting the environment variable.

### Step 1 - Find Your Source Org's Username

In the source org, find the username for the agent's default user. The username is defined in an agent's `.agent` file, in the `default_agent_user` property. For example:

```bash
default_agent_user: "digitalagent.00dob000002dgxhf324f6b53d31@salesforce.com"
```

### Step 2 - Update Your sfdx-project.json File

In your Salesforce DX project's `sfdx-project.json` file, configure your `replacements` property. Be sure to replace all instances of the agent username. In this example, we specify replacement in all metadata (`*-meta.xml`) and agent script (`*.agent`) files. We use the environment variable `TARGET_AGENT_USER` for string substitution. (Your project's needs might be different).

```bash
{
  "packageDirectories": [
    {
      "path": "force-app",
      "default": true
    }
  ],
  "name": "test_metadata_string",
  "namespace": "",
  "sfdcLoginUrl": "https://login.salesforce.com",
  "sourceApiVersion": "66.0",
  "replacements": [
    {
      "glob": "force-app/main/default/bots/**/*-meta.xml",
      "stringToReplace": "digitalagent.00dob000002dgxhf324f6b53d31@salesforce.com",
      "replaceWithEnv": "TARGET_AGENT_USER"
    },
    {
      "glob": "force-app/main/default/aiAuthoringBundles/**/*.agent",
      "stringToReplace": "digitalagent.00dob000002dgxhf324f6b53d31@salesforce.com",
      "replaceWithEnv": "TARGET_AGENT_USER"
    }
  ]
}
```

### Step 3 - Specify Source Username During Deployment

When [executing the deployment](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.md##step-7-deploy-agent-metadata-to-a-new-org), assign the target org's agent username to the TARGET_AGENT_USER environment variable.

```bash
TARGET_AGENT_USER="digitalagent.00dob000002dgw5b9802e014bf4@salesforce.com" sf project deploy start --source-dir force-app --target-org my-target
```
