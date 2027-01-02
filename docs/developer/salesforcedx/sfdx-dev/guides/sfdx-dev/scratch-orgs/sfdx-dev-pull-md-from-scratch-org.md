---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4cfaad65a5747ca105369647873e316c2cc675100040bdd01a54c16e82630ae
title: Retrieve Source from the Scratch Org to Your Project
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-pull-md-from-scratch-org.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-pull-md-from-scratch-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad59952b483d295ce5e706efa1d75e3d01fc38db27457fe344f644245b128ba1
products:
  - Salesforce Platform
---

# Retrieve Source from the Scratch Org to Your Project

After you do an initial deploy, your changes are tracked between your local file system and your scratch org. If you change metadata in your scratch org, retrieve those changes to your local project to keep both in sync.

**note:** Scratch orgs have source tracking enabled by default. But sometimes you don’t want source tracking, such as in a continuous integration environment when you want to speed up deployments. You can opt out of source tracking when you create the scratch org by specifying the `--no-track-source` flag.

```nolang
sf org create scratch --definition-file config/project-scratch-def.json --no-track-source
```

See [Create Scratch Orgs](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-create.md) for more reasons to disable source tracking.

To run the retrieve commands described in the remainder of this topic, first open a terminal (macOS and Linux) or command window (Windows) and then change to your Salesforce DX project directory.

## Preview a Retrieve

Before you retrieve metadata from an org, you can preview the components that will be retrieved, the potential conflicts, and the ignored files by executing `project retrieve preview`. For example, this command displays a preview of retrieving changed metadata from a scratch org with the alias `MyGroovyScratchOrg` to your local project.

```nolang
sf project retrieve preview --target-org MyGroovyScratchOrg
```

**tip:** You can create an alias for an org using `alias set`. To display the usernames and aliases of all the scratch orgs you’ve created, run `org list`.

## Retrieve Metadata from Your Scratch Org

To retrieve changed source from your default scratch org to your project, run this command

```nolang
sf project retrieve start
```

The command displays what it retrieved and where in your local Salesforce DX project it puts it. This sample output shows a retrieve of the `DiscountSpecial` Apex class and `DiscountPermSet` permission set into the `force-app/main/default` directory.

```nolang
Preparing retrieve request... ⣟
Preparing retrieve request... Succeeded

Retrieved Source
====================================================================================================================
| State   Name            Type          Path
| ─────── ─────────────── ───────────── ────────────────────────────────────────────────────────────────────────────
| Created DiscountSpecial ApexClass     force-app/main/default/classes/DiscountSpecial.cls
| Created DiscountSpecial ApexClass     force-app/main/default/classes/DiscountSpecial.cls-meta.xml
| Created DiscountPermSet PermissionSet force-app/main/default/permissionsets/DiscountPermSet.permissionset-meta.xml

```

Use flags to target the source you want to retrieve, rather than everything that’s changed.

- Use the `--metadata` flag to retrieve specific metadata components, such as Apex classes.
- Use the `--manifest` flag to retrieve components in a manifest file.
- Use `--source-dir` to retrieve source in a package directory.

See the reference information about [project retrieve start](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_retrieve_start.html) for examples and other flags you can specify.

## Select Files to Ignore During Retrieves

It’s likely that you have some files that you don’t want to sync between the project and scratch org. Add these files to the `.forceignore` file so they’re ignored by the retrieve command.

## If the Retrieve Detects File Conflicts

During development, you change files locally in your file system and change the scratch org using builders and editors. Usually, these changes don’t cause a conflict and involve unique files. Also, the `project retrieve start` command doesn’t handle merges. Projects and scratch orgs are meant to be used by one developer.

However, if you run `project retrieve start`, and conflicts are detected, Salesforce CLI terminates the operation and doesn’t retrieve the source. Instead, it displays conflict information, such as this sample output. The PropertyController Apex class has been changed both locally and in the org, but the changes are in conflict.

```nolang
sf project retrieve start
Preparing retrieve request... ⣾ Sending request to org
 STATE    FULL NAME          TYPE      FILE PATH
 ──────── ────────────────── ───────── ───────────────────────────────────────────────────────────────────
 Conflict PropertyController ApexClass <dir>force-app/main/default/classes/PropertyController.cls-meta.xml
Preparing retrieve request... Error
Error (1): There are changes in your local files that conflict with the org changes you're trying to retrieve.


```

First decide which change you want to keep. To keep the change that’s in the org, rerun the retrieve and specify the `--ignore-conflicts` flag.

```nolang
sf project retrieve start --ignore-conflicts
```

To keep the local change, run the `project deploy start` command to deploy the change to your org, and specify the `--ignore-conflicts` flag.

```nolang
sf project deploy start --ignore-conflicts
```

**See Also**

- [Retrieve Source from the Scratch Org to Your Project](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-pull-md-from-scratch-org.md)
- [How to Exclude Source When Syncing](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-exclude-source.md)
- [Track Changes Between Your Project and Org](https://developer.salesforce.com/docs/platform/sfdx-dev/source-tracking/sfdx-dev-source-tracking.md)
- [_VS Code Command_: SFDX: Retrieve Source to Org](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/deploy-changes.html)
