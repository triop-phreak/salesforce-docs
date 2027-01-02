---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ab4e93a207548e488e28533b03291e1be5a58e26734b23f83c36b43ea90c109
title: Manage and Maintain Your Snapshots
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/snapshots/sfdx-dev-snapshots-maintain.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-maintain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c5a4aa49392dc820fbced190460a9d90ffe75d1bb84a4dc00c25cf8cce481e4
products:
  - Salesforce Platform
---

# Manage and Maintain Your Snapshots

You can check the status of snapshot creation, list all snapshots, and delete a snapshot.

## Check the Status of a Snapshot Creation

Creating a snapshot can take a while. Use the snapshot name or ID to check its creation status.

```nolang
sf org get snapshot --snapshot <name or ID> --target-dev-hub <username or alias>
```

For example:

```nolang
sf org get snapshot --snapshot dhsnapshot --target-dev-hub my-dev-hub
```

After the status changes to `Active`, you can use the snapshot to create scratch orgs.

```nolang
Name               Value
 ──────────────────  ────────────────────
 Id                  0Oo1Q0000004C93SXX
 Snapshot Name       dhsnapshot
 Description         Dreamhouse app
 Status              Active
 Source Org          00D050000004ipAEXX
 Created Date        09/22/2023, 02:07 PM
 Last Modified Date  09/22/2023, 02:14 PM
 Expiration Date     2024-09-21
 Last Cloned Date
 Last Cloned By Id

```

## List All Scratch Org Snapshots

You can view all the snapshots in a Dev Hub org that you have access to. If you’re an admin, you can see all snapshots associated with the Dev Hub org. If you’re a user, you can see only your snapshots, unless a Dev Hub admin gives you View All Records permissions.

```nolang
sf org list snapshot --target-dev-hub <username or alias>
```

## Delete a Scratch Org Snapshot

If you don’t need a snapshot anymore or run out of active snapshots, you can delete a snapshot. Dev Hub admins can delete any snapshot, while users can delete only their snapshots unless a Dev Hub admin gives the user Modify All Records permissions. Deleting a snapshot frees up a license to create an additional snapshot, but the associated data is retained for 100 days after the snapshot was created.

This example identifies the snapshot for deletion by snapshot name.

```nolang
sf org delete snapshot --snapshot dhsnapshot --target-dev-hub my-dev-hub
```

This example identifies the snapshot for deletion by snapshot ID.

```nolang
sf org delete snapshot --snapshot 0OoWt00000000A1BCD --target-dev-hub my-dev-hub
```
