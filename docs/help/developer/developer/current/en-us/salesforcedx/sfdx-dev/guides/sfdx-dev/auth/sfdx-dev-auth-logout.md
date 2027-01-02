---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8db06f607d273e1a4aa7481f703d31445109fb44fb776ecc6698fea06ad7f382
title: Log Out of an Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-logout.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b88feebf303f765c954c7e2330bae25bb0bfb3c2fb573d0332e4bbf954c3b6df
products:
  - Salesforce Platform
---

# Log Out of an Org

For security purposes, you can use the Salesforce CLI to log out of any org you’ve previously authorized. This practice prevents other users from accessing your orgs if you don’t want them to.

**important:** The only way to access an org after you log out of it is with a password. By default, new scratch orgs contain one administrator with no password. Therefore, to avoid losing access to a scratch org, set a password for at least one user of a scratch org if you want to access it again after logging out. If you don’t want to access the scratch org again, delete it with `org delete scratch` rather than log out of it.

To log out of an org, run `org logout` from a terminal (macOS and Linux) or command prompt (Windows). This example uses the alias `my-hub-org` to log out.

```nolang
sf org logout --target-org my-hub-org
```

To log out of all your orgs, including scratch orgs, use the `--all` flag.

```nolang
sf org logout --all
```

To access an org again, other than a scratch org, reauthorize it.

When you log out of an org, it no longer shows up in the `org list` output. If you log out of a Dev Hub org, the associated scratch orgs show up only if you specify the `--all` flag.

**See Also**

- [_Salesforce CLI Command Reference_: org logout](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org.html)
- [_VS Code Command_: SFDX: Log Out from All Authorized Orgs, SFDX: Log Out from Default Org](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/default-org.html)
