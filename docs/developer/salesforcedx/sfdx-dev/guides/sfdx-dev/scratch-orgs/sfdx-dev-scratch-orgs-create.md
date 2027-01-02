---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 298e0d281dcbb8ad824c595941b823d1e88e1e34aa98935892f69e44c6de4dc7
title: Create Scratch Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-create.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 053ede7b9831d9e228bdf8f840b67ce98c7e1781c27b7f419b29ce229410785b
products:
  - Salesforce Platform
---

# Create Scratch Orgs

Easily spin up a scratch org and open it directly from the command line.

Before you create a scratch org:

- Set up your Salesforce DX project
- Authorize the Dev Hub org
- Create the scratch org definition file (build your own or use an org shape)

You can create scratch orgs for different functions, such as for feature development, for development of packages that contain a namespace, or for user acceptance testing.

**tip:** Delete any unneeded or malfunctioning scratch orgs in the Dev Hub org or via the command line so that they don’t count against your active scratch org allocations.

Indicate the path to the scratch definition file relative to your current directory. For sample repos and new projects, this file is located in the config directory.

## Ways to Create Scratch Orgs

Create a scratch org for development using a scratch org definition file, give the scratch org an alias, and indicate that this scratch org is the default. Use the `--target-dev-hub` flag to specify your Dev Hub org’s username or alias; if you don’t specify this flag, the command uses your default Dev Hub.

```nolang
sf org create scratch --definition-file config/project-scratch-def.json --alias MyScratchOrg --set-default --target-dev-hub MyHub
```

You can override many of the options in the user definition file by specifying the corresponding flag at the command line when you run `org create scratch`. This technique allows multiple users or continuous integration jobs to share a base definition file and then customize options when they run the command. This example overrides the adminEmail and edition options.

```nolang
sf org create scratch --definition-file config/project-scratch-def.json --admin-email me@email.com --edition developer
```

You’re not required to specify a definition file when you create a scratch org, as long as you specify the required flag `--edition`.

```nolang
sf org create scratch --edition developer
```

This example creates a scratch org from a snapshot with the specified name.

```nolang
sf org create scratch --snapshot dhsnapshot --wait 10 --target-dev-hub MyHub
```

This example creates a scratch org from an org shape with the specified ID.

```nolang
sf org create scratch --source-org 00DB1230000Ifx5
```

Create a scratch org for user acceptance testing or to test installations of packages. In this case, you don’t want to create a scratch org with a namespace. You can use this command to override the namespace value in the scratch org definition file. This example also specifies the scratch org’s duration, which indicates when the scratch org expires (in 1-30 days). The default duration is 7 days.

```nolang
sf org create scratch --definition-file config/project-scratch-def.json --no-namespace --duration-days 30
```

Specify the Salesforce release for the scratch org. During the Salesforce release transition, you can specify the release (preview or previous) when creating a scratch org. See [Select the Salesforce Release for a Scratch Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-version-selection.md) for details.

```nolang
sf org create scratch --edition developer --release preview
```

Request a scratch org, but don’t wait for it complete, by specifying the `--async` flag.

```nolang
sf org create scratch --edition developer --async
```

The command displays a job ID that you pass to the `org resume scratch` command. Use this command to also resume a scratch org creation that times out.

```nolang
sf org resume scratch --job-id 2SRB0000CSqdJOAT
```

Create a scratch org with source tracking disabled.

```nolang
sf org create scratch --definition-file config/project-scratch-def.json --no-track-source
```

## View Scratch Org Creation Progress

While executing, the `org create scratch` command displays running information about the background processes. When the command completes, it displays two important pieces of information: the org ID and the username.

```nolang
 ────────────── Creating Scratch Org ──────────────

 ✔ Prepare Request 11ms
 ✔ Send Request 11.73s
 ◯ Wait For Org - Skipped
 ✔ Available 12ms
 ✔ Authenticate 1.51s
 ✔ Deploy Settings 2.14s
 ✔ Done 0ms

 Request Id: 2SRWs000003y7mUOAQ (​https://cbdocorg.my.salesforce.com/2SRWs000003y7mUOAQ​)
 OrgId: 00DE200000DHqsM
 Username: test-lvsbbdryeaxn@example.com
 Alias: myscratch
 Elapsed Time: 15.40s

Your scratch org is ready.
```

## Open the Scratch Org

```nolang
sf org open --target-org test-st9thgoyyyq3@example.com
```

If you used the `--alias` flag to set an alias, you can use that value for `--target-org`.

```nolang
sf org open --target-org MyScratchOrg
```

## Salesforce Release Transition Periods

Timing is everything during the Salesforce release transition period. During the transition period, you can intend to create a scratch org on the current release but find that the scratch org is unexpectedly created on the preview release. If the instance on which the scratch is created transitions to the preview release after the creation request is initiated, the scratch org is created on the preview version instead of the current version. During this transition period, there’s no way to know when the sandbox (CS) instance will be upgraded.

If you open the scratch org and it isn’t on the expected version, you have some options. See “How Release Transitions Can Affect the Scratch Org Version” in [Select the Salesforce Release for a Scratch Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-version-selection.md).

## Troubleshooting Tips

If the create command runs into an error, it’s not always clear if the scratch org was created. Issue this command on your Dev Hub org to see if it returns the scratch org ID, which confirms the existence of a scratch org that was created today and owned by you:

```nolang
sf data query --query "SELECT ID, Name, Status FROM ScratchOrgInfo WHERE CreatedBy.Name = '<your name>' AND CreatedDate = TODAY" --target-org <Dev Hub org>
```

Use this information to determine if the creation actually worked. For example, let’s say your name is Jane Doe, and you created an alias for your Dev Hub org called DevHub:

```nolang
sf data query --query "SELECT ID, Name, Status FROM ScratchOrgInfo WHERE CreatedBy.Name = 'Jane Doe' AND CreatedDate = TODAY" --target-org DevHub
```

**See Also**

- [ScratchOrgInfo sObject API Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_scratchorginfo.htm)
- [Project Setup](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-workspace-setup.md)
- [Authorization](https://developer.salesforce.com/docs/platform/sfdx-dev/auth/sfdx-dev-auth.md)
- [Build Your Own Scratch Org Definition File](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-def-file.md)
- [Deploy Source From Your Project to the Scratch Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-push-md-to-scratch-org.md)
- [_VS Code Command_: SFDX: Create a Default Scratch Org](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/vscode-overview.html)
