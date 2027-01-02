---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f31edebdcaef68f4d0ee932fc1dc291742fdf7284f2340a4b46e43ffba61a349
title: "Step 2: Authentication"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/introduction/authentication.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c3197274004fe855c06791f0c155d0e5d8eee88196f5450edd6264a21ba34ce
products:
  - Salesforce Platform
---

# Step 2: Authentication

The first action in an API-based integration is authenticating requests with your Salesforce org. Bulk API 2.0 and Bulk API both support OAuth 2.0 access tokens.

Bulk API 2.0 is a REST-based API that supports all OAuth 2.0 flows supported by other Salesforce REST APIs. Bulk API 2.0 requires an access token (also known as a “bearer token”) for authentication. This topic, and the remainder of this Quick Start, describe getting an access token and using it to make Bulk API 2.0 requests with cURL.

For new Bulk API integrations, use an OAuth access token in an `Authorization` header. Bulk API also supports session IDs in an `X-SFDC-Session` header for legacy integrations. For details, see [Set an Authorization or Session Header](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-session-header.md).

If your external client app or connected app requires DPoP, both APIs need a DPoP-bound access token and a DPoP proof in each request. See [OAuth 2.0 DPoP Guide](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_dpop_guide.htm&type=5) in _Salesforce Help_.

**note:** These examples use an access token. Any API call that requires a session ID doesn’t work with these instructions.

While it’s possible to create and authenticate against your own [connected app](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create.htm&type=5), Salesforce CLI is used in these Quick Start examples for convenience. Effectively, Salesforce CLI is a connected app with which you can authenticate and requires no work to configure.

The examples in this Quick Start use the cURL tool to send HTTP requests that access, create, and manipulate resources in Salesforce. If you use a different tool to send requests, you can use the same elements from the cURL examples to send requests. Although these instructions describe a scenario with a Developer org, they work in the same way with any type of Salesforce org. The cURL tool is pre-installed on many Linux and macOS systems. Windows users can download a version at [curl.se](https://curl.se/). When using HTTPS on Windows, ensure that your system meets the cURL requirements for SSL.

**note:** cURL is an open-source tool and isn’t supported by Salesforce.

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
