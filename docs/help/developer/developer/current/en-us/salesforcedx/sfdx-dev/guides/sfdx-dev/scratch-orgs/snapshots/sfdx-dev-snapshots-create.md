---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be70f76afc1d9eb1104788f90f71844e2fb0a19ed309ae51857808ffb89c6b81
title: Create a Scratch Org Snapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/snapshots/sfdx-dev-snapshots-create.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a7ebf5a5d0820cbeab9e0a1765c7523ef12bfbe824fe439ebb9c35faf26c3f7
products:
  - Salesforce Platform
---

# Create a Scratch Org Snapshot

You can create a snapshot if the source scratch org wasn’t created using a snapshot or with a namespace.

Before you begin:

- Enable Dev Hub in your production org, or another org you use to create scratch orgs.
- Enable Scratch Org Snapshots in the Dev Hub org.
- Be sure that non-admin users have the proper permissions to use scratch orgs and snapshots. See [Assign a License and Permissions to Snapshot Users](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-assign-permset-and-licenses.md) for details.

A snapshot captures the state of a scratch org at a point in time. To update your snapshot, delete it and create another snapshot. Unlike an org shape, a snapshot includes installed packages, metadata, and data. The time to create a snapshot depends on the size of the source scratch org. To speed up snapshot creation time, include only what’s necessary for your project.

**note:** If you continue to modify the source scratch org after you run the snapshot command, not all the modifications will be reflected in the snapshot. Instead, complete the configuration of the source scratch org before creating the snapshot.

Command syntax:

```nolang
sf org create snapshot --name <name> --source-org <ID or alias of scratch org> \
--target-dev-hub <username or alias of Dev Hub org> --description <text>
```

A snapshot name can have a maximum length of 15 characters. It can contain only alphanumeric characters (no special characters or spaces, even if the name is surrounded by quotation marks during creation).

**tip:** To view the aliases, usernames, and IDs of your authenticated orgs and scratch orgs, run the `org list` command.

Example:

```nolang
sf org create snapshot --name dhsnapshot --source-org dreamhouse-scratch \
--target-dev-hub my-dev-hub --description "Dreamhouse app"
```

Your request is initially InProgress:

```nolang
Name               Value
──────────────────  ────────────────────
Id                  0Oo1Q0000004C93SXX
Snapshot Name       dhsnapshot
Description         Dreamhouse app
Status              InProgress
Source Org          00D050000004ipAEXX
Created Date        09/22/2023, 02:07 PM
Last Modified Date  09/22/2023, 02:07 PM
Expiration Date     2023-12-21
```

To check the status of the request, see [Manage and Maintain Your Snapshots](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-maintain.md).
