---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d8c323c7693a60ce33b12f6e55226983e93580ea5a8fbd14b2dceec4fe297fb
title: project generate manifest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_generate_manifest.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_generate_manifest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cae8355bc7c79707a68dc6843bb31990855617577c0f4e9bc345908d980e5eef
products:
  - Salesforce Platform
---


# project generate manifest

Create a project manifest that lists the metadata components you want to deploy or retrieve.

## Description for project generate manifest

Create a manifest from a list of metadata components (--metadata) or from one or more local directories that contain source files (--source-dir). You can specify either of these flags, not both.

Use --type to specify the type of manifest you want to create. The resulting manifest files have specific names, such as the standard package.xml or destructiveChanges.xml to delete metadata. Valid values for this flag, and their respective file names, are:

<ul><li>package : package.xml (default)</li><li>pre : destructiveChangesPre.xml</li><li>post : destructiveChangesPost.xml</li><li>destroy : destructiveChanges.xml</li></ul>

See https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy_deleting_files.htm for information about these destructive manifest files.

Use --name to specify a custom name for the generated manifest if the pre-defined ones don’t suit your needs. You can specify either --type or --name, but not both.

To include multiple metadata components, either set multiple --metadata &lt;name&gt; flags or a single --metadata flag with multiple names separated by spaces. Enclose names that contain spaces in one set of double quotes. The same syntax applies to --include-packages and --source-dir.

To build a manifest from the metadata in an org, use the --from-org flag. You can combine --from-org with the --metadata flag to include only certain metadata types, or with the --excluded-metadata flag to exclude certain metadata types. When building a manifest from an org, the command makes many concurrent API calls to discover the metadata that exists in the org. To limit the number of concurrent requests, use the SF_LIST_METADATA_BATCH_SIZE environment variable and set it to a size that works best for your org and environment. If you experience timeouts or inconsistent manifest contents, then setting this environment variable can improve accuracy. However, the command takes longer to run because it sends fewer requests at a time.

## Aliases for project generate manifest

`force:source:manifest:create`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--excluded-metadata` | N/A | **Type:** Value<br><br>Metadata types to exclude when building a manifest from an org. Specify the name of the type, not the name of a specific component. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--from-org` | N/A | **Type:** Value<br><br>Username or alias of the org that contains the metadata components from which to build a manifest. |
| `--include-packages` | `-c` | **Type:** Value<br>**Valid Values:** `managed`, `unlocked`<br><br>Package types (managed, unlocked) whose metadata is included in the manifest; by default, metadata in managed and unlocked packages is excluded. Metadata in unmanaged packages is always included. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--metadata` | `-m` | **Type:** Value<br><br>Names of metadata components to include in the manifest. |
| `--name` | `-n` | **Type:** Value<br><br>Name of a custom manifest file to create. |
| `--output-dir` | `-d` | **Type:** Value<br><br>Directory to save the created manifest. |
| `--source-dir` | `-p` | **Type:** Value<br><br>Paths to the local source files to include in the manifest. |
| `--type` | `-t` | **Type:** Value<br>**Valid Values:** `pre`, `post`, `destroy`, `package`<br><br>Type of manifest to create; the type determines the name of the created file. |

## Examples for project generate manifest

Create a manifest for deploying or retrieving all Apex classes and custom objects:

```shell
sf project generate manifest --metadata ApexClass --metadata CustomObject
```

Create a manifest for deleting the specified Apex class:

```shell
sf project generate manifest --metadata ApexClass:MyApexClass --type destroy
```

Create a manifest for deploying or retrieving all the metadata components in the specified local directory; name the file myNewManifest.xml:

```shell
sf project generate manifest --source-dir force-app --name myNewManifest
```

Create a manifest from the metadata components in the specified org and include metadata in any unlocked packages:

```shell
sf project generate manifest --from-org test@myorg.com --include-packages unlocked
```

Create a manifest from specific metadata types in an org:

```shell
sf project generate manifest --from-org test@myorg.com --metadata ApexClass,CustomObject,CustomLabels
```

Create a manifest from all metadata components in an org excluding specific metadata types:

```shell
sf project generate manifest --from-org test@myorg.com --excluded-metadata StandardValueSet
```

