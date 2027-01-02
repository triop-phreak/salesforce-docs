---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b3acab7d504053491c666a0e266cd7951127d6405d3e24a13f9c27f3318a2ac
title: package1 version create get
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package1/cli_reference_package1_version_create_get.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package1_version_create_get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 774d92927ffbae0c30e3d8acbf2c0bd68e6b4ee7e40cdaf698061459fab9e28b
products:
  - Salesforce Platform
---


# package1 version create get

Retrieve the status of a package version creation request.

## Aliases for package1 version create get

`force:package1:version:create:get`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--request-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID of the PackageUploadRequest (starts with 0HD). |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for package1 version create get

Get the status of the creation request for the package version with the specified ID in your default org:

```shell
sf package1 version create get --request-id 0HD...
```

Same as previous example, but use the specified org:

```shell
sf package1 version create get --request-id 0HD... --target-org myorg@example.com
```

