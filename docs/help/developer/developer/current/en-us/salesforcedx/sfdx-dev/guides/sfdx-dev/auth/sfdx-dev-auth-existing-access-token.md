---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0862379caebcecb1541b645609ecf41e20c017201941fb12a935718fa06e7b3f
title: Use an Existing Access Token
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-existing-access-token.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-existing-access-token.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 380bece05111ad8e206559fb35be5160923800712bc9d48d57346fa598398e27
products:
  - Salesforce Platform
---

# Use an Existing Access Token

When you authorize an org using the `org login` commands, Salesforce CLI takes care of generating and refreshing all tokens, such as the access token. But sometimes you want to run a few CLI commands against an existing org without going through the entire authorization process. In this case, you provide the access token and URL of the Salesforce instance that hosts the org to which you want to connect.

Almost all CLI commands that have the `--target-org | -o` flag accept an access token. The only exception is `org display user`.

1.  Open a terminal (macOS and Linux) or command prompt (Windows).

2.  Run the `org display` command to get the instance URL for the org to connect to. See the value for the `Instance Url` key.

    ```nolang
    sf org display --target-org myorg
    === Org Description

     KEY             VALUE
     ─────────────── ───────────────────────────────────────────────
     Access Token    [REDACTED] Use 'sf org auth show-access-token' to view
    ...
     Instance Url    https://creative-impala-20hx3-dev-ed.my.salesforce.com
    ...
    ```

3.  Run the `org auth show-access-token` command to get the access token.

    ```nolang
    sf org auth show-access-token --target-org myorg

    ✔ You're about to reveal the access token for "myorg". This token grants full access
    to the org with your current permissions. Sharing or logging this token is equivalent to sharing your
    credentials. Do you want to continue?

    # Yes
    ┌──────────────┬────────────────────────────────────────────┐
    │ Key          │ Value                                      │
    ├──────────────┼────────────────────────────────────────────┤
    │ Access Token │ 00D8H0000007wprAQkAQAlOT5H<truncated>    │
    └──────────────┴────────────────────────────────────────────┘
    ```

4.  Use `config set` to set the `org-instance-url` configuration variable. To set it locally, run the command from a Salesforce DX project; to set it globally, use the `--global` flag.

    ```nolang
    sf config set org-instance-url=https://creative-impala-20hx3-dev-ed.my.salesforce.com --global
    ```

5.  When you run the CLI command, use the org’s access token as the value for the `--target-org` flag rather than the org’s username. For example:

    ```nolang
    sf project deploy start --source-dir <source-dir> --target-org 00D8H0000007wprAQkAQAlOT5H
    ```

    **tip:** If your access token contains a `!` character, you must sometimes escape it with a backslash (`\`). For example, if your access token is `00007wpr!AQkAQA`, specify it this way: `--target-org 00007wpr\!AQkAQA`

Salesforce CLI doesn’t store the access token in its internal files. It uses it only for this CLI command run.

**See Also**

- [Authorization Information for an Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-view-info.md)
- [_Salesforce CLI Command Reference_: config set](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_config.html)
- [_Salesforce CLI Command Reference_: project deploy start](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project.html)
