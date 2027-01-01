---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87bf2cc5c6c6e982fb5839f3242be3832da0823d4547c14fa96a91ac055f7195
title: Connect and Prepare Your Development Environment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-functions/functions/guide/quick-start/connect-dev-org.md
canonical_url: https://developer.salesforce.com/docs/platform/functions/guide/connect-dev-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 688570c0c4923061bd6ba9d1df6ed187db3549ad5969f458f8f5b4bbaea94be8
products:
  - Salesforce Platform
---
# Connect and Prepare Your Development Environment

**note:** This Quick Start includes instructions for developing with scratch orgs. We recommend using a Dev Hub and scratch org for Salesforce Functions development. See [Develop Functions Using Sandbox Orgs](https://developer.salesforce.com/docs/platform/functions/dev-guide/sandbox-orgs.md) to incorporate sandbox orgs into your Salesforce Functions development.

Connect to your Dev Hub, then connect to Salesforce Functions.

## Connect to Your Dev Hub

The Developer Hub (Dev Hub) lets you create and manage scratch orgs. The scratch org is a source-driven and disposable deployment of Salesforce code and metadata.

### Confirm Dev Hub is Enabled

In your Dev Hub org, from **Setup**, enter "Dev Hub" in the **Quick Find** box. Select **Dev Hub** and make sure the "Enable Dev Hub" switch is toggled on.

See [Configure Your Org](https://developer.salesforce.com/docs/platform/functions/configure_your_org.md) for more information.

### Login and Set an Alias To Your Dev Hub

Log in to your Dev Hub using your username and password.

```sh
sf org login web --set-default --alias MyDevHubAlias --set-default-dev-hub
```

- `--alias` set an alias for the authenticated org, which you use in subsequent CLI commands
- `--set-default` set this org as the default org for all commands
- `--set-default-dev-hub` set this org as the default Dev Hub for creating scratch orgs

**tip:** In VS Code, from the command palette, select **SFDX: Authorize a Dev Hub**.

## Connect to Salesforce Functions

Log in to Salesforce Functions using the CLI.

```sh
sf login functions
```

The command `sf login functions` opens a browser page where you can log in to your Salesforce Functions account. Use the same credentials you used to connect your Dev Hub org.

## Create a Scratch Org

When developing your function, use scratch orgs created from your Dev Hub org to test Salesforce data access. Scratch orgs are disposable Salesforce orgs that support development and testing. Make sure to first enable Functions in your Dev Hub org.

To create a scratch org for your function, first edit the `config/project-scratch-def.json` file in your DX project. Add the “Functions” feature:

**config/project-scratch-def.json**

```javascript
{
  "orgName": "Acme Company",
  "edition": "Developer",
  "features": ["Functions"]
}
```

Use your updated `project-scratch-def.json` to create a scratch org with the `sf org create scratch` CLI command:

```sh
sf org create scratch --set-default --definition-file config/project-scratch-def.json --alias MyScratchOrgAlias
```

To access your scratch org, use the `sf org open` CLI command, which logs in to your scratch org in a new browser window.

By default, scratch orgs expire after 7 days. Salesforce Functions doesn't remove compute environments for expired orgs, so you must manually delete compute environments for expired scratch orgs.

For more information, see [Scratch Orgs](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs.htm).

**tip:** Keep track of the scratch org alias you use—you’ll need it again when you invoke your function. You also need it when you create the compute environment associated with your scratch org.

## Create a Compute Environment

After creating the scratch org, create a Salesforce compute environment that's associated with that org. Your functions deploy to this compute environment.

```sh
sf env create compute -o MyOrgAlias -a MyComputeEnv # use your scratch org alias
```

- `-o` Alias of the org the compute environment is connected to
- `-a` Alias for the newly created compute environment
