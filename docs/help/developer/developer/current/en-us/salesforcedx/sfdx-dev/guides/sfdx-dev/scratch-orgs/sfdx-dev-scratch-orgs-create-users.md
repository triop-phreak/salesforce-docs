---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d039d5e080f796edd269421f4590a7978cff6231aa3074353acbc0f3e2dfab18
title: Create a Scratch Org User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-create-users.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-create-users.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00555420244daa2a2f81f3269193cd983631114300f4ee59ee391aeaa33c68e9
products:
  - Salesforce Platform
---

# Create a Scratch Org User

Although scratch orgs were designed to be used by one developer, sometimes you need other users to test with different profiles and permission sets.

Use the `org create user` command to create a user. Specify the `--set-alias` flag to assign a simple name to the user that you can reference in later CLI commands. When the command completes, it outputs the new username and user ID.

```nolang
sf org create user --set-alias qa-user --target-org my-scratch
Successfully created user "1690397809_test-st9thgoyyyq3@example.com" with ID 0058I002inzvQAA for org 00D80000PhAkUAK.

See more details about this user by running "sf org user display -o 1690397809774_test-st9thgoyyyq3@example.com".
```

Users are associated with a specific scratch org. Specify the scratch org username or alias at the command line with the `--target-org` flag if it isn’t already set as the default. If you try to create a user for a non-scratch org, the `org create user` command fails.

You can customize the new user by creating a [definition file](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-users-def-file.md) and specifying it with the `--definition-file` flag.

```nolang
sf org create user --set-alias qa-user --definition-file config/user-def.json
```

View the list of users associated with a scratch org with the `org list users` command. The (A) on the left identifies the administrator user that was created when the scratch org was created.

```nolang
sf org list users --target-org my-scratch
=== Users in org 00D80000PhAkUAK

 Default Alias      Username                                    Profile Name         User Id
 ─────── ────────── ─────────────────────────────────────────── ──────────────────── ───────────────
 (A)     my-scratch test-st9thgoyyyq3@example.com               System Administrator 0058I002inzvQAA
         qa-user    1690397809_test-st9thgoyyyq3@example.com    Standard User        0058I002inzvQAA
```

Display details about a user with the `org display user` command.

```nolang
sf org display user --target-org qa-user
Warning: Secrets are now hidden from 'sf org display user' command output. Use the 'sf org auth' commands instead. <truncated for readability>

=== User Description

 key          label
 ──────────── ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Username     1690397809_test-st9thgoyyyq3@example.com
 Profile Name Standard User
 Id           0058I002inzvQAA
 Org Id       00D80000PhAkUAK
 Access Token [REDACTED] Use 'sf org auth show-access-token' to view
 Instance Url https://connect-enterprise-1121-dev-ed.scratch.my.salesforce.com
 Login Url    https://connect-enterprise-1121-dev-ed.scratch.my.salesforce.com
 Alias        qa-user
```

Display sensitive information (access token, password, and SFDX Auth URL) about a user with these `org auth` commands.

- `org auth show-access-token`
- `org auth show-sfdx-auth-url`
- `org auth show-password`
