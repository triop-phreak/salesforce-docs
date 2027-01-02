---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2564dc5e5e46bc89323128e84dfd950c1d3bfd537c54d972c9afa490975d7a7
title: org list sobject record-counts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_list_sobject_record-counts.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_list_sobject_record-counts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf012128ca02bf5a96f4d1159ba399a24b8655696b12d46aa570c3c2509deb4c
products:
  - Salesforce Platform
---


# org list sobject record-counts

Display record counts for the specified standard or custom objects.

## Description for org list sobject record-counts

Use this command to get an approximate count of the records in standard or custom objects in your org. These record counts are the same as the counts listed in the Storage Usage page in the Setup UI. The record counts are approximate because they're calculated asynchronously and your org's storage usage isn't updated immediately. To display all available record counts, run the command without the --sobject flag.

## Aliases for org list sobject record-counts

`force:limits:recordcounts:display`

`limits:recordcounts:display`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--sobject` | `-s` | **Type:** Value<br>**Default value:** ``<br><br>API name of the standard or custom object for which to display record counts. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org list sobject record-counts

Display all available record counts in your default org:

```shell
sf org list sobject record-counts
```

Display record counts for the Account, Contact, Lead, and Opportunity objects in your default org:

```shell
sf org list sobject record-counts --sobject Account --sobject Contact --sobject Lead --sobject Opportunity
```

Display record counts for the Account and Lead objects for the org with alias "my-scratch-org":

```shell
sf org list sobject record-counts --sobject Account --sobject Lead --target-org my-scratch-org
```

