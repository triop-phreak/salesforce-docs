---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23d75ac82e1c964254c7797c1857b1db0526674414a0a652578a37a3952b37db
title: org list metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_list_metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_list_metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fda3bca2cfbca2f15c39f2d0f4caacab2ef93acb41fbdf6765e9cd123d83382
products:
  - Salesforce Platform
---


# org list metadata

List the metadata components and properties of a specified type.

## Description for org list metadata

Use this command to identify individual components in your manifest file or if you want a high-level view of particular metadata types in your org. For example, you can use this command to return a list of names of all the CustomObject or Layout components in your org, then use this information in a retrieve command that returns a subset of these components.

The username that you use to connect to the org must have the Modify All Data or Modify Metadata Through Metadata API Functions permission.

## Aliases for org list metadata

`force:mdapi:listmetadata`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>API version to use; default is the most recent API version.<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--folder` | N/A | **Type:** Value<br><br>Folder associated with the component; required for components that use folders; folder names are case-sensitive.<br><br>Examples of metadata types that use folders are Dashboard, Document, EmailTemplate, and Report. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--metadata-type` | `-m` | **Type:** Value<br>**Required**<br><br>Metadata type to be retrieved, such as CustomObject; metadata type names are case-sensitive. |
| `--output-file` | `-f` | **Type:** Value<br><br>Pathname of the file in which to write the results. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org list metadata

List the CustomObject components, and their properties, in the org with alias "my-dev-org":

```shell
sf org list metadata --metadata-type CustomObject --target-org my-dev-org
```

List the CustomObject components in your default org, write the output to the specified file, and use API version 57.0:

```shell
sf org list metadata --metadata-type CustomObject --api-version 57.0 --output-file /path/to/outputfilename.txt
```

List the Dashboard components in your default org that are contained in the "folderSales" folder, write the output to the specified file, and use API version 57.0:

```shell
sf org list metadata --metadata-type Dashboard --folder folderSales --api-version 57.0 --output-file /path/to/outputfilename.txt
```

