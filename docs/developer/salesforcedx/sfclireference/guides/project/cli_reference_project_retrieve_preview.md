---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4367f10ce79c2437698137633623c4b19777f827df7a7f9403bec3af6315884
title: project retrieve preview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_retrieve_preview.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_retrieve_preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3061fe74a6563d0e4e92a13a8b785027d2a56dab9c57e25b589517eff140cd4e
products:
  - Salesforce Platform
---


# project retrieve preview

Preview a retrieval to see what will be retrieved from the org, the potential conflicts, and the ignored files.

## Description for project retrieve preview

You must run this command from within a project.

The command outputs a table that describes what will happen if you run the "sf project retrieve start" command. The table lists the metadata components that will be retrieved and deleted. The table also lists the current conflicts between files in your local project and components in the org. Finally, the table lists the files that won't be retrieved because they're included in your .forceignore file.

If your org allows source tracking, then this command displays potential conflicts between the org and your local project. Some orgs, such as production org, never allow source tracking. Source tracking is enabled by default on scratch and sandbox orgs; you can disable source tracking when you create the orgs by specifying the --no-track-source flag on the "sf org create scratch|sandbox" commands.

## Aliases for project retrieve preview

`retrieve:metadata:preview`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--concise` | N/A | **Type:** Boolean<br><br>Show only the changes that will be retrieved; omits files that are forceignored. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--ignore-conflicts` | `-c` | **Type:** Boolean<br><br>Don't display conflicts in the preview of the retrieval.<br><br>This flag applies only to orgs that allow source tracking. It has no effect on orgs that don't allow it, such as production orgs. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for project retrieve preview

Preview the retrieve of all changes from your default org:

```shell
sf project retrieve preview
```

Preview the retrieve when ignoring any conflicts from an org with alias "my-scratch":

```shell
sf project retrieve preview --ignore-conflicts --target-org my-scratch
```

