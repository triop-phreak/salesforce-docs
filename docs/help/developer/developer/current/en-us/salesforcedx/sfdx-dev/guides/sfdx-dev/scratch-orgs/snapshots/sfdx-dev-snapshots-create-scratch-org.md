---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9c489da2200c938930277a746b7bb372253bf2b8f26adc8f01c938cce9a3bf6
title: Create a Scratch Org Based on a Snapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/snapshots/sfdx-dev-snapshots-create-scratch-org.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-create-scratch-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e53164263fd646f92044e43ac75f5a2dcff42ecf16d664d7970ae01610c634c
products:
  - Salesforce Platform
---

# Create a Scratch Org Based on a Snapshot

The snapshot must belong to the Dev Hub that you’re using to create the scratch org. We recommend that you create a scratch org definition file that references the snapshot, although you can also reference it directly with the `--snapshot` flag of `org create scratch`. Changing or deleting a scratch org has no effect on a snapshot.

## Create the Scratch Org Definition File

The scratch org definition file is the blueprint for your scratch org. It’s likely that your snapshot includes all the required features and settings to configure the scratch orgs created from it.

Using our Dreamhouse scratch org as an example, let’s create a scratch org definition file called dhsnapshot-scratch-def.json that contains only two entries: `orgName` and `snapshot`, which is the name you gave the snapshot when you created it.

**important:** Be sure you use the `snapshot` option instead of `edition` in the scratch org definition file.

```nolang
{
  "orgName": "Salesforce",
  "snapshot": "dhsnapshot"
}

```

When creating the scratch org definition file, don’t include these options:

- edition
- features
- hasSampleData
- release
- sourceOrg

## Add Settings to the Scratch Org Definition File to Override Default Snapshot Settings

Some scratch org settings aren’t inherited from the org snapshot. In these cases, you can add these settings in the scratch org definition file to achieve the desired scratch org configuration when creating a scratch org from a snapshot.

This example scratch org definition file illustrates adding some scratch org settings, in the event that these settings weren’t inherited from the scratch org snapshot.

```nolang
{
  "orgName": "Salesforce",
  "snapshot": "dhsnapshot",
  "settings": {
    "activitiesSettings": {
      "enableCalendarHomeLWC": false
    },
    "omniChannelSettings": {
      "enableOmniSkillRouting": true
      "enableOmniChannel": true
    },
    "experienceBundleSettings": {
      "enableExperienceBundleMetadata": true
    },
    "oauthOidcSettings": {
      "blockOAuthUnPwFlow": true
    },
    "mobileSettings": {
      "enableS1EncryptedStoragePref2": false
    },
    "securitySettings": {
      "lockerServiceNext": false
    }
  }
}
```

## Create the Scratch Org Based On Your Snapshot

It can take Salesforce longer to create a scratch org from a snapshot, so we suggest you increase the `--wait` value so the command doesn’t time out. Remember to set the `--target-dev-hub` flag to the same Dev Hub org associated with the snapshot.

For example:

```nolang
sf org create scratch --definition-file config/dhsnapshot-scratch-def.json \
--alias dh-scratch-ci --wait 10 --target-dev-hub my-dev-hub
```

This example shows how to use the `--snapshot` flag to directly reference the snapshot without using a defintion file.

```nolang
sf org create scratch --snapshot dhsnapshot \
--alias dh-scratch-ci --wait 10 --target-dev-hub my-dev-hub
```

You can indicate whether the scratch org you create from the snapshot has a namespace, which is important if you’re using scratch orgs for second-generation package development.

- Define a namespace in the sfdx-project.json file. The resulting scratch org has a namespace, which means that any unpackaged metadata from the snapshot is now namespaced in the resulting scratch org.
- Use the `--no-namespace` flag to ensure the resulting scratch org doesn’t have a namespace, even if you have a namespace specified in the sfdx-project.json file.

Success! Development and testing with scratch orgs just got a whole lot easier.

**note:** To minimize the time to create a scratch org, some scratch orgs based on snapshots can be created from a pool of orgs that are preconfigured for creation. If a scratch org based on a snapshot is created from this pool, the scratch org information shows that it was created by a role called Pooled Org Admin, rather than the user who created the scratch org.

## Determine the Release Version for the Resulting Scratch Org

Normally, a scratch org is created on the same release version as the Dev Hub org regardless of how the scratch org was created: using the standard method, an org shape, or a snapshot. However, during Salesforce Preview, a scratch org can be created on a different release version from the Dev Hub org, if the snapshot release version differs from the Dev Hub’s release version.

During the Salesforce release transition, release version differences can occur for these scenarios:

- The Dev Hub org is on the current generally available Salesforce release, but the snapshot is created on the preview release version.
- The Dev Hub has upgraded to the preview release, but the snapshot was created on the current release version.

In cases where the Dev Hub org and snapshot release versions differ, the resulting scratch org is created on the same release version as the snapshot, as illustrated in this table.

| Dev Hub Release Version | Snapshot Release Version | Resulting Scratch Org Release Version |
| ----------------------- | ------------------------ | ------------------------------------- |
| Current                 | Current                  | Current                               |
| Current                 | Preview                  | Preview                               |
| Preview                 | Current                  | Current                               |
| Preview                 | Preview                  | Preview                               |

## Snapshot Error Codes

See [Scratch Org Error Codes](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_error_codes.htm) for details.
