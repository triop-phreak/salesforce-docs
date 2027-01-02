---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdf907587804364f07365ce336beccffe030c92b81fedce198b1b2ead35977f7
title: project retrieve start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_retrieve_start.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_retrieve_start.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea310559917b312a0f002b2234334d78f796f9675771e3e56d46f187e76bed81
products:
  - Salesforce Platform
---


# project retrieve start

Retrieve metadata from an org to your local project.

## Description for project retrieve start

You must run this command from within a project.

Metadata components are retrieved in source format by default. Retrieve them in metadata format by specifying the --target-metadata-dir flag, which retrieves the components into a ZIP file in the specified directory.

If your org allows source tracking, then this command tracks the changes in your source. Some orgs, such as production orgs, never allow source tracking. Source tracking is enabled by default on scratch and sandbox orgs; you can disable source tracking when you create the orgs by specifying the --no-track-source flag on the "sf org create scratch|sandbox" commands.

To retrieve multiple metadata components, either use multiple --metadata &lt;name&gt; flags or use a single --metadata flag with multiple names separated by spaces. Enclose names that contain spaces in one set of double quotes. The same syntax applies to --source-dir.

## Aliases for project retrieve start

`retrieve:metadata`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | `-a` | **Type:** Value<br><br>Target API version for the retrieve.<br><br>Use this flag to override the default API version, which is the latest version supported the CLI, with the API version in your package.xml file. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--ignore-conflicts` | `-c` | **Type:** Boolean<br><br>Ignore conflicts and retrieve and save files to your local filesystem, even if they overwrite your local changes.<br><br>This flag applies only to orgs that allow source tracking. It has no effect on orgs that don't allow it, such as production orgs. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--manifest` | `-x` | **Type:** Value<br><br>File path for the manifest (package.xml) that specifies the components to retrieve.<br><br>If you specify this flag, don’t specify --metadata or --source-dir. |
| `--metadata` | `-m` | **Type:** Value<br><br>Metadata component names to retrieve. Wildcards (`*`) supported as long as you use quotes, such as `ApexClass:MyClass*`. |
| `--output-dir` | `-r` | **Type:** Value<br><br>Directory root for the retrieved source files.<br><br>The root of the directory structure into which the source files are retrieved.<br><br>If the target directory matches one of the package directories in your sfdx-project.json file, the command fails.<br><br>Running the command multiple times with the same target adds new files and overwrites existing files. |
| `--package-name` | `-n` | **Type:** Value<br><br>Package names to retrieve. Use of this flag is for reference only; don't use it to retrieve packaged metadata for development.<br><br>The metadata of the supplied package name(s) will be retrieved into a child directory of the project. The name of that child directory matches the name of the package. The retrieved metadata is meant for your reference only, don't add it to a source control system for development and deployment. For package development, retrieve the metadata using a manifest (`--manifest` flag) or by targeting a source controlled package directory within your project (`--source-dir` flag). |
| `--root-type-with-dependencies` | N/A | **Type:** Value<br>**Valid Values:** `Bot`, `AiAgentDefinitionVersion`<br><br>Metadata type whose dependent types should also be retrieved. |
| `--single-package` | N/A | **Type:** Boolean<br><br>Indicates that the zip file points to a directory structure for a single package. |
| `--source-dir` | `-d` | **Type:** Value<br><br>File paths for source to retrieve from the org.<br><br>The supplied paths can be to a single file (in which case the operation is applied to only one file) or to a folder (in which case the operation is applied to all source files in the directory and its subdirectories). |
| `--target-metadata-dir` | `-t` | **Type:** Value<br><br>Directory that will contain the retrieved metadata format files or ZIP. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--unzip` | `-z` | **Type:** Boolean<br><br>Extract all files from the retrieved zip file. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `33 minutes`<br><br>Number of minutes to wait for the command to complete and display results to the terminal window.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you. |
| `--zip-file-name` | N/A | **Type:** Value<br><br>File name to use for the retrieved zip file. |

## Examples for project retrieve start

Retrieve all remote changes from your default org:

```shell
sf project retrieve start
```

Retrieve the source files in the "force-app" directory from an org with alias "my-scratch":

```shell
sf project retrieve start --source-dir force-app --target-org my-scratch
```

Retrieve all the Apex classes and custom objects whose source is in the "force-app" directory. The list views, layouts, etc, that are associated with the custom objects are also retrieved. Both examples are equivalent:

```shell
sf project retrieve start --source-dir force-app/main/default/classes force-app/main/default/objects
```

```shell
sf project retrieve start --source-dir force-app/main/default/classes --source-dir force-app/main/default/objects
```

Retrieve all Apex classes that are in all package directories defined in the "sfdx-project.json" file:

```shell
sf project retrieve start --metadata ApexClass
```

Retrieve a specific Apex class; ignore any conflicts between the local project and org (be careful with this flag, because it will overwrite the Apex class source files in your local project if there are conflicts!):

```shell
sf project retrieve start --metadata ApexClass:MyApexClass --ignore-conflicts
```

Retrieve specific Apex classes that match a pattern; in this example, retrieve Apex classes whose names contain the string "MyApex":

```shell
sf project retrieve start --metadata 'ApexClass:MyApex*'
```

Retrieve the source files in the "force-app" directory; if any of the retrieved metadata is of type "Bot", also retrieve all dependent components of the Bot, such as GenAiPlannerBundles, GenAiPlugins, and GenAiFunctions:

```shell
sf project retrieve start --source-dir force-app -root-type-with-dependencies Bot
```

Retrieve a custom object called ExcitingObject that's in the SBQQ namespace:

```shell
sf project retrieve start --metadata CustomObject:SBQQ__ExcitingObject
```

Retrieve all custom objects in the SBQQ namespace by using a wildcard and quotes:

```shell
sf project retrieve start --metadata 'CustomObject:SBQQ__*'
```

Retrieve all list views for the Case standard object:

```shell
sf project retrieve start --metadata 'ListView:Case*'
```

Retrieve all custom objects and Apex classes found in all defined package directories (both examples are equivalent):

```shell
sf project retrieve start --metadata CustomObject ApexClass
```

```shell
sf project retrieve start --metadata CustomObject --metadata ApexClass
```

Retrieve all metadata components listed in a manifest:

```shell
sf project retrieve start --manifest path/to/package.xml
```

Retrieve metadata from a package:

```shell
sf project retrieve start --package-name MyPackageName
```

Retrieve metadata from multiple packages, one of which has a space in its name (both examples are equivalent):

```shell
sf project retrieve start --package-name Package1 "PackageName With Spaces" Package3
```

```shell
sf project retrieve start --package-name Package1 --package-name "PackageName With Spaces" --package-name Package3
```

Retrieve the metadata components listed in the force-app directory, but retrieve them in metadata format into a ZIP file in the "output" directory:

```shell
sf project retrieve start --source-dir force-app --target-metadata-dir output
```

Retrieve in metadata format and automatically extract the contents into the "output" directory:

```shell
sf project retrieve start --source-dir force-app --target-metadata-dir output --unzip
```

