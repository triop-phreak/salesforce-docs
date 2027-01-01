---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f06427d99fb90e37fea8b27f9e41d420457911b987ecab94179eaff9486f8ba
title: Keep up with the Latest Salesforce CLI Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tools_cli_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tools_cli_enhancements.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f557f99586a893c3521540cf1943634e71e7f203052a6ec29862602f1103697b
description: Stay up to date with recent Salesforce CLI enhancements.
products:
  - Cross Cloud
release: "262"
---
# Keep up with the Latest Salesforce CLI Enhancements

Stay up to date with recent Salesforce CLI enhancements.

**Where:** These changes apply to Salesforce CLI version 2.117.7 and later.

**How:** Read the [Salesforce CLI weekly release notes](https://github.com/forcedotcom/cli/blob/main/releasenotes/README.md#salesforce-cli-release-notes) for detailed information about all the new and changed features and issue fixes in recent releases.

## Generate New App Components

Use these new CLI commands to generate app artifacts.

- `template generate digital-experience site` (Developer Preview): Generate an Experience Cloud site.
- `template generate flexipage` (Beta): Generate a FlexiPage, also known as a Lightning page.
- `template generate ui-bundle`: Generate a UI bundle, which contains the code and metadata to build a UI experience that uses non-native Salesforce frameworks, such as React.
- `ui-bundle dev`: Preview a UI bundle locally and in real-time, without deploying it to your org.

This example generates a React-based UI bundle called `MyReactApp` in the `force-app/main/default/uiBundles` directory.

```
sf template generate ui-bundle --name MyReactApp --template reactbasic --output-dir force-app/main/default/uiBundles
```

## Generate New Types of DX Projects

Use these new `--template` values to generate new types of DX projects with the `template project generate` command.

- `reactinternalapp` or `reactexternalapp`: Template for generating a React-based internal or external DX project.
- `agent`: Template for generating a DX project that contains a sample agent. The project also contains a scratch org configuration file that has the features and settings for creating an Agentforce-ready scratch org.

Also use the new `--lwc-language typescript` flag to set the language of the Lightning Web Components in the DX project to TypeScript. If not specified, the default is JavaScript.

This example shows how to generate a React-based DX project that contains scaffolding for external UI bundle use cases. Any Lightning Web Components in the project use TypeScript rather than the default JavaScript:

```
 sf template generate project --name myreactproject --template reactexternalapp --lwc-language typescript
```

## Easily Show the Ignore Files in Your Project

The debug log information outputted by the `--dev-debug` flag (for any CLI command) now includes the list of files that the deployment or retrieval ignored. Use this information to debug your `.forceignore` file and understand exactly what's being ignored when you run `project deploy|retrieve start`.

## New JIT Plugins

We added these two plugins to the just-in-time (JIT) list:

- [lightning-dev](https://github.com/salesforcecli/plugin-lightning-dev): Contains the `lightning dev app`, `lightning dev component`, and `lightning dev site` commands.
- [ui-bundle-dev](https://github.com/salesforcecli/plugin-ui-bundle-dev): Contains the `ui-bundle dev` command.

Just-in-time (JIT) plugins aren't released in the core Salesforce CLI. Rather, when you run a CLI command that's contained in the plugin, Salesforce CLI first checks if the plugin is installed. If it's not, Salesforce CLI automatically installs it and then runs your command.

## Add Comments to Flag Values Files (Community Contribution)

Improve the usability and maintainability of the [configuration files that contain flag values](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_flag_values_in_files.htm) by adding comments that begin with either `#` or `//`.

For example, say the file `flags/sobject` in your DX project contains the value of the `--sobject` flag of `data create record`. You can comment the file like this:

```
# Create a record in the Account object
Account
```

A member of the Salesforce CLI open-source community, [Jon Freed](https://github.com/jon-freed), contributed this new feature. Thank you.

#### See Also

- [_Salesforce CLI Command Reference_: template Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_template_commands_unified.htm)
- [_Salesforce CLI Command Reference_: package Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_package_commands_unified.htm)
- [_Salesforce CLI Command Reference_: ui-bundle Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_ui-bundle_commands_unified.htm)
- [_Salesforce CLI Command Reference_: dev Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_dev_commands_unified.htm)
- [_Salesforce CLI Setup Guide_: Specify Flag Values in Files](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_flag_values_in_files.htm)