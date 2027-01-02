---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6deeb07524efe3bbb459f50b400ff715b63d7ae3ceb64137f884b0e0159a758
title: org list snapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_list_snapshot.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_list_snapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cff61cc0aa7921e06c35fdfe1c30583143eb5102524ad9e837aaa15abe263bea
products:
  - Salesforce Platform
---


# org list snapshot

List scratch org snapshots.

## Description for org list snapshot

You can view all the snapshots in a Dev Hub that you have access to. If you’re an admin, you can see all snapshots associated with the Dev Hub org. If you’re a user, you can see only your snapshots unless a Dev Hub admin gives you View All permissions.

To create a snapshot, use the "sf org create snapshot" command. To get details about a snapshot request, use "sf org get snapshot".

## Aliases for org list snapshot

`force:org:snapshot:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-dev-hub` | `-v` | **Type:** Value<br>**Required**<br><br>Username or alias of the Dev Hub org. Not required if the `target-dev-hub` configuration variable is already set. |

## Examples for org list snapshot

List snapshots in the default Dev Hub:

```shell
sf org list snapshot
```

List snapshots in the Dev Hub with alias SnapshotDevHub:

```shell
sf org list snapshot --target-dev-hub SnapshotDevHub
```

