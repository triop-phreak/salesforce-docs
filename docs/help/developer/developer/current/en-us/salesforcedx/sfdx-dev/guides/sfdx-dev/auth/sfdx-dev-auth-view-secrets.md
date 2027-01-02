---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cca166521c69dc5b3850d1a670c0f25cb9272e75e7def00b58a10be985f8a044
title: View Org Authentication Secrets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-view-secrets.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-view-secrets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eef02d1f5bea6f8d6812a23950c849fdb9316e527042687e96e7822cf2c0490f
products:
  - Salesforce Platform
---

# View Org Authentication Secrets

Use dedicated commands to explicitly retrieve sensitive authentication information, such as access tokens, passwords, and SFDX authorization URLs.

To improve security, sensitive authentication information isn't displayed in the output of standard CLI commands, such as `sf org display` and `sf org list`. Instead, use the dedicated `org auth show-*` commands to explicitly retrieve credentials when needed.

**note:** The `org auth show-*` commands expose sensitive credentials that grant access to your org. Sharing or logging these secrets is equivalent to sharing your login credentials, resulting in unintended access and escalation of privilege. Handle them with care and avoid storing them in unencrypted files or logs.

## View Access Token

To retrieve an org's access token, run this command from a terminal (macOS and Linux) or command prompt (Windows).

```nolang
sf org auth show-access-token --target-org <username-or-alias>
```

The command prompts you to confirm before displaying the token. To bypass the prompt in non-interactive environments such as CI/CD pipelines, use the `--json` or `--no-prompt` flag.

## View SFDX Authorization URL

To retrieve an org's Salesforce DX authorization URL, run this command.

```nolang
sf org auth show-sfdx-auth-url --target-org <username-or-alias>
```

This URL contains all the information needed to authorize the org in a continuous integration (CI) environment. The command prompts you to confirm before displaying the URL. To bypass the prompt, use the `--json` or `--no-prompt` flag.

## View User Password

To retrieve the password for a scratch org user, run this command.

```nolang
sf org auth show-user-password --target-org <username-or-alias>
```

The command prompts you to confirm before displaying the password. To bypass the prompt, use the `--json` or `--no-prompt` flag.
