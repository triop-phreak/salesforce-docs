---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e2ea8b49e7d308bef6a1529112ffda5c6bff7b7e1df39c37d8089f91e92c1c2
title: Authorization Information for an Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-view-info.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-view-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71eeaf4fb90ac11f3401ca80d4eaf91ed9cf66004c809acf83b0d5b81546f009
products:
  - Salesforce Platform
---

# Authorization Information for an Org

You can view information for all orgs that you’ve authorized and the scratch orgs that you’ve created.

To view authorization information about an org, run this command from a terminal (macOS and Linux) or command prompt (Windows).

```nolang
sf org display --target-org <username-or-alias>
```

If you have set a default org, you don’t have to specify the `--target-org` flag. To display the usernames for all the active orgs that you’ve authorized or created, run `org list`.

If you’ve set an alias for an org, you can specify it with the `--target-org` flag. This example uses the `my-scratch-org` alias.

```nolang
sf org display --target-org my-scratch-org

Warning: Secrets are now hidden from 'sf org display' command output. Use the 'sf org auth' commands instead. As a temporary workaround, you can set SF_TEMP_SHOW_SECRETS=true to render these secrets. This workaround will be removed in an upcoming release.

=== Org Description

 KEY             VALUE
 ─────────────── ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Access Token    [REDACTED] Use 'sf org auth show-access-token' to view
 Alias           my-scratch-org
 Api Version     58.0
 Client Id       PlatformCLI
 Created By      jdoe@fabdevhub.org
 Created Date    2023-06-09T17:59:18.000+0000
 Dev Hub Id      jdoe@fabdevhub.org
 Edition         Developer
 Expiration Date 2023-06-16
 Id              00D8H0000007wprU
 Instance Url    https://java-connect-41-dev-ed.scratch.my.salesforce.com
 Org Name        Your Company
 Signup Username test-gm9uud@example.com
 Status          Active
 Username        test-gm9uud@example.com
```

**note:** To help prevent security breaches, the `org display` output doesn’t include sensitive authentication information such as access tokens, passwords, SFDX auth URLs, client secrets, or refresh tokens. To explicitly retrieve these secrets, use the `sf org auth show-*` commands.

**See Also**

- [OAuth 2.0 Web Server Authentication Flow](https://help.salesforce.com/articleView?id=remoteaccess_oauth_web_server_flow.htm)
- [Salesforce DX Usernames and Orgs](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-cli-usernames-orgs.md)
