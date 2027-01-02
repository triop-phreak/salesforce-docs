---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1577e6a91dd0f5dea9de7385ed31b9eed5fe97b01a2673ad67d6659896a3ecc4
title: package convert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_convert.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_convert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d285fb45b56822a7ed77787ad010fd56626e4bfa00a3a6f6a53939ddd4b56c1e
products:
  - Salesforce Platform
---


# package convert

Convert a managed-released first-generation managed package into a second-generation managed package.

## Description for package convert

The package conversion command automatically selects the latest released major.minor first-generation managed package version, and converts it into a second-generation managed package version.

Use --patch-version to specify a released patch version.

To retrieve details about a package version create request, including status and package version ID (04t), run "sf package version create report -i 08c...".

To protect the contents of your package and to prevent unauthorized installation of your package, specify the --installation-key flag.

To promote a package version to released, you must use the --code-coverage parameter. The package must also meet the code coverage requirements.

To list package version creation requests in the org, run "sf package version create list".

## Aliases for package convert

`force:package:convert`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--code-coverage` | `-c` | **Type:** Boolean<br><br>Calculate and store the code coverage percentage by running the packaged Apex tests included in this package version.<br><br>Before you can promote and release a managed package version, the Apex code must meet a minimum 75% code coverage requirement. |
| `--definition-file` | `-f` | **Type:** Value<br><br>Path to a definition file that contains features and org preferences that the metadata of the package version depends on.<br><br>This definition file is similar to the scratch org definition file. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--installation-key` | `-k` | **Type:** Value<br><br>Installation key for key-protected package.<br><br>Either an --installation-key value or the --installation-key-bypass flag is required. |
| `--installation-key-bypass` | `-x` | **Type:** Boolean<br><br>Bypass the installation key requirement.<br><br>If you bypass this requirement, anyone can install your package. Either an --installation-key value or the --installation-key-bypass flag is required. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--package` | `-p` | **Type:** Value<br>**Required**<br><br>ID (starts with 033) of the first-generation managed package to convert. |
| `--patch-version` | `-a` | **Type:** Value<br><br>Specific released patch version to be converted.<br><br>Specify a released patch version as major.minor.patch to convert to a second-generation managed package version. |
| `--seed-metadata` | `-m` | **Type:** Value<br><br>Directory containing metadata to be deployed prior to conversion.<br><br>The directory containing metadata that will be deployed on the build org prior to attempting package conversion. |
| `--target-dev-hub` | `-v` | **Type:** Value<br>**Required**<br><br>Username or alias of the Dev Hub org. Not required if the `target-dev-hub` configuration variable is already set. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Display verbose command output. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `0 minutes`<br><br>Minutes to wait for the package version to be created. |

## Examples for package convert

Create a second-generation managed package version from the first-generation managed package with the specified ID and give it the installation key "password123"; uses your default Dev Hub org:

```shell
sf package convert --package 033... --installation-key password123
```

Similar to previous example, but uses the specified Dev Hub org:

```shell
sf package convert --package 033... --installation-key password123 --target-dev-hub devhuborg@example.com
```

