---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3336d3cb60f5d5634613a93206ac390b021ff6f7773d9a55a23c155f832f020d
title: package push-upgrade schedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_push-upgrade_schedule.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_push-upgrade_schedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: effcc60d30b97702065641fb9773512a084a9b9b8c561010f5c6b7fe0b00557c
products:
  - Salesforce Platform
---


# package push-upgrade schedule

Schedule a package push upgrade.

## Description for package push-upgrade schedule

Represents a push upgrade request for upgrading a package in one or many orgs from one version to another version.

To initiate a push upgrade for an unlocked or second-generation managed package, the Create and Update Second-Generation Packages user permission is required.

For second-generation managed packages, the push upgrade feature is available only for packages that have passed AppExchange security review. To enable push upgrades for your managed package, log a support case in the Salesforce Partner Community.

For unlocked packages, push upgrades are enabled by default.

Use the --migrate-to-2GP flag to indicate you’re installing a converted second-generation managed package into an org that has the first-generation managed package version of that package installed.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--migrate-to-2gp` | N/A | **Type:** Boolean<br><br>Upgrade from a first-generation managed package (1GP) to a second-generation managed package (2GP). Required when you’re pushing a 2GP package to orgs with the 1GP version installed. |
| `--org-file` | `-f` | **Type:** Value<br><br>Filename of the CSV file that contains the list of subscriber org IDs that need the package upgrade. Either --org-list or --org-file must be specified.<br><br>The file must contain one org per line. The org ID must be the only value in each row.<br><br>All listed orgs must have a package version installed in their org that is lower than the package version you specified for the --package flag. |
| `--org-list` | `-l` | **Type:** Value<br><br>Comma-separated list of subscriber org IDs that need the package upgrade. Either --org-list or --org-file must be specified. |
| `--package` | `-p` | **Type:** Value<br>**Required**<br><br>ID (starts with 04t) of the package version that the package is being upgraded to. The package version must be an active, non-beta package version. |
| `--start-time` | `-t` | **Type:** Value<br><br>Date and time (UTC) when the push upgrade is processed. Set to the earliest time that you want Salesforce to attempt to start the upgrade.<br><br>Scheduled push upgrades begin as soon as resources are available on the Salesforce instance, which is either at or after the start time you specify. In certain scenarios, the push upgrade starts a few hours after the scheduled start time.<br><br>As a best practice, schedule push upgrades at off-peak hours like 1:00 AM Saturday.<br><br>If you don't specify this flag, the push upgrade is scheduled to run as soon as resources are available on the Salesforce instance. |
| `--target-dev-hub` | `-v` | **Type:** Value<br>**Required**<br><br>Username or alias of the Dev Hub org that owns the package.<br><br>Overrides the value of the target-dev-hub configuration variable, if set. |

## Examples for package push-upgrade schedule

Schedule a push upgrade that initiates at a specified time:

```shell
sf package push-upgrade schedule --package 04txyz --start-time "2024-12-06T21:00:00" --org-file upgrade-orgs.csv --target-dev-hub myHub
```

Schedule a push upgrade that initiates as soon as possible:

```shell
sf package push-upgrade schedule --package 04txyz --org-file upgrade-orgs.csv --target-dev-hub myHub
```

Schedule a push migration from a 1GP package to a 2GP package:

```shell
sf package push-upgrade schedule --migrate-to-2gp --package 04txyz --start-time "2024-12-06T21:00:00" --org-file upgrade-orgs.csv --target-dev-hub myHub
```

