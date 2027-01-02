---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ead93f970947917487f72b227a9d5a8f97c7a58a89002560117cc6ce7261427
title: "Step Two: Set Up Authentication"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/quickstart/quickstart-oauth.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/quickstart-oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a65943db1f525f3f60d6dddd23083608cc85991394c0d97cf86775d908ed4cfd
products:
  - Salesforce Platform
---

# Step Two: Set Up Authentication

To successfully send requests, REST API requires an access token obtained by authentication. Although you can create and authenticate against your own connected app, these Quick Start examples use Salesforce CLI for convenience. Salesforce CLI is a connected app that you can authenticate, and it requires no work to configure.

Complete these steps in your [Developer Edition org or development sandbox](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart_dev_org.htm).

## Get an Access Token with Salesforce CLI

Use the access token (also known as a “bearer token”) that you get from Salesforce CLI to authenticate cURL requests.

1.  Install or update Salesforce CLI.

    1.  If you already have Salesforce CLI installed, update it using the instructions in [Update Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_update_cli.htm).
    2.  If you need to [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm), install the latest version for your operating system.
    3.  [Verify Your Installation](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm#sfdx_setup_install_cli_verify).

2.  Log in to your Developer org with Salesforce CLI.

    ```nolang
    sf org login web
    ```

    A browser opens to https://login.salesforce.com.

    To log in to a sandbox, append the `--instance-url` flag and specify your sandbox URL:

    ```nolang
    sf org login web --instance-url https://MyDomainName--SandboxName.sandbox.my.salesforce.com
    ```

3.  In the browser, log in to your Developer org or sandbox with your user’s credentials.
4.  In the browser, click **Allow** to allow access.

    At the command line, you see a similar confirmation message.

    ```nolang
    Successfully authorized juliet.capulet@empathetic-wolf-g5qddtr.com with org ID 00D5fORGIDEXAMPLE
    ```

5.  At the command line, get the access token by viewing authentication information about your org.

    ```nolang
    sf org display --target-org <username>
    ```

    For example:

    ```nolang
    sf org display --target-org juliet.capulet@empathetic-wolf-g5qddtr.com
    ```

    Example command output:

    ```nolang
    === Org Description

     KEY             VALUE
     ─────────────── ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
     Access Token    00DE0X0A0M0PeLE!AQcAQH0dMHEXAMPLEzmpkb58urFRkgeBGsxL_QJWwYMfAbUeeG7c1EXAMPLEDUkWe6H34r1AAwOR8B8fLEz6nEXAMPLE
     Api Version     59.0
     Client Id       PlatformCLI
     Created By      jules@sf.com
     Created Date    2023-11-16T20:35:21.000+0000
     Dev Hub Id      jules@sf.com
     Edition         Developer
     Expiration Date 2023-11-23
     Id              00D5fORGIDEXAMPLE
     Instance Url    https://MyDomainName.my.salesforce.com
     Org Name        Dreamhouse
     Signup Username juliet.capulet@empathetic-wolf-g5qddtr.com
     Status          Active
     Username        juliet.capulet@empathetic-wolf-g5qddtr.com
    ```

    In the command output, make note of the long Access Token string and the Instance Url string. You need both to make cURL requests.

    **note:** To get a new token after your access token expires, repeat this step of viewing your authentication information.

## Optional Salesforce CLI Shortcuts

After you’ve authenticated successfully, try out these optional shortcuts in your cURL workflow to streamline future authentication with the Salesforce CLI.

**List My Orgs**

```nolang
sf org list
```

Lists all the orgs that you’ve created or authenticated to.

**Open My Org**

```nolang
sf org open --target-org <username>
```

Opens the specified org (identified by username or alias) in your browser. Because you’ve successfully authenticated with this org previously using the `org login web` Salesforce CLI command, it’s not required to provide your credentials again.

**Display the Access Token for My Org**

```nolang
sf org display --target-org <username>
```

Output includes your access token, client ID, connected status, org ID, instance URL, username, and alias, if applicable.

**Set an Alias for My Username**

For convenience, create an alias for your username so that you don’t have to enter the entire Salesforce string. For example, instead of

```nolang
juliet.capulet@empathetic-wolf-g5qddtr.com
```

Create an alias like

```nolang
dev
```

To set the alias in this example, run

```nolang
sf alias set dev juliet.capulet@empathetic-wolf-g5qddtr.com
```

**Use These Commands in a Script**

Use the CLI’s JSON output by invoking the `--json` flag. Requesting JSON output provides a consistent output format, which is ideal for running scripts. Without the `--json` flag, the CLI can change the output format.

**See Also**

- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_unified.htm)
- [_Salesforce Help_: Authorize Apps with OAuth](https://help.salesforce.com/articleView?id=xcloud.remoteaccess_authenticate.htm&type=5)
