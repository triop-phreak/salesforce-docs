---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55690e76d926f011c03caaeef8c2a35519a6a47a042c570896bf9a03d8c7dd85
title: org list metadata-types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_list_metadata-types.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_list_metadata-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07c54e7707349fd66728454eaa3261eeb1e4feadfcaca2d2eb9754556ec60dd9
products:
  - Salesforce Platform
---


# org list metadata-types

Display details about the metadata types that are enabled for your org.

## Description for org list metadata-types

The information includes Apex classes and triggers, custom objects, custom fields on standard objects, tab sets that define an app, and many other metadata types. Use this information to identify the syntax needed for a &lt;name&gt; element in a manifest file (package.xml).

The username that you use to connect to the org must have the Modify All Data or Modify Metadata Through Metadata API Functions permission.

## Aliases for org list metadata-types

`force:mdapi:describemetadata`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>API version to use; default is the most recent API version.<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--output-file` | `-f` | **Type:** Value<br><br>Pathname of the file in which to write the results.<br><br>Directing the output to a file makes it easier to extract relevant information for your package.xml manifest file. The default output destination is the terminal or command window console. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org list metadata-types

Display information about all known and enabled metadata types in the org with alias "my-dev-org" using API version 57.0:

```shell
sf org list metadata-types --api-version 57.0 --target-org my-dev-org
```

Display only the metadata types that aren't yet supported by Salesforce CLI in your default org and write the results to the specified file:

```shell
sf org list metadata-types --output-file /path/to/outputfilename.txt --filter-known
```

