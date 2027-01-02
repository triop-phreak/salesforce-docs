---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4f93600c818d3825b4b0f94e090257a5b1802e862907d0bfa4efa959d14382f
title: project deploy preview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_deploy_preview.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 971f64de3820cbf5e19e9e723ea28d68794025db3a4d969f0cf2dbe778a9c218
products:
  - Salesforce Platform
---


# project deploy preview

Preview a deployment to see what will deploy to the org, the potential conflicts, and the ignored files.

## Description for project deploy preview

You must run this command from within a project.

The command outputs a table that describes what will happen if you run the "sf project deploy start" command. The table lists the metadata components that will be deployed and deleted. The table also lists the current conflicts between files in your local project and components in the org. Finally, the table lists the files that won't be deployed because they're included in your .forceignore file.

If your org allows source tracking, then this command displays potential conflicts between the org and your local project. Some orgs, such as production org, never allow source tracking. Source tracking is enabled by default on scratch and sandbox orgs; you can disable source tracking when you create the orgs by specifying the --no-track-source flag on the "sf org create scratch|sandbox" commands.

To preview the deployment of multiple metadata components, either set multiple --metadata &lt;name&gt; flags or a single --metadata flag with multiple names separated by spaces. Enclose names that contain spaces in one set of double quotes. The same syntax applies to --source-dir.

## Aliases for project deploy preview

`deploy:metadata:preview`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--concise` | N/A | **Type:** Boolean<br><br>Show only the changes that will be deployed; omits files that are forceignored. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--ignore-conflicts` | `-c` | **Type:** Boolean<br><br>Don't display conflicts in preview of the deployment.<br><br>This flag applies only to orgs that allow source tracking. It has no effect on orgs that don't allow it, such as production orgs. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--manifest` | `-x` | **Type:** Value<br><br>Full file path for manifest (package.xml) of components to preview.<br><br>All child components are included. If you specify this flag, don’t specify --metadata or --source-dir. |
| `--metadata` | `-m` | **Type:** Value<br><br>Metadata component names to preview. |
| `--source-dir` | `-d` | **Type:** Value<br><br>Path to the local source files to preview.<br><br>The supplied path can be to a single file (in which case the operation is applied to only one file) or to a folder (in which case the operation is applied to all metadata types in the directory and its subdirectories).<br><br>If you specify this flag, don’t specify --metadata or --manifest. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for project deploy preview

```shell
NOTE: The commands to preview a deployment and actually deploy it use similar flags. We provide a few preview examples here, but see the help for "sf project deploy start" for more examples that you can adapt for previewing.
```

Preview the deployment of source files in a directory, such as force-app, to your default org:

```shell
sf project deploy preview  --source-dir force-app
```

Preview the deployment of all Apex classes to an org with alias "my-scratch":

```shell
sf project deploy preview --metadata ApexClass --target-org my-scratch
```

Preview deployment of a specific Apex class:

```shell
sf project deploy preview --metadata ApexClass:MyApexClass
```

Preview deployment of all components listed in a manifest:

```shell
sf project deploy preview --manifest path/to/package.xml
```

