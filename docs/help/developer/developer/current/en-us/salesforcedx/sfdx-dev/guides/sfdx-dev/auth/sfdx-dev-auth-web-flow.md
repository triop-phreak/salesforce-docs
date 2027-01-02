---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0986f0cfff7d1506b2d0a6b9a8cfffea51b544fb8f39e3dfee9c40d124ad2524
title: Authorize an Org Using a Browser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-web-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-web-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0088154764892aeb551cdc482a8c7ec78ef3e9a739210bf8be3815b1b8346fb4
products:
  - Salesforce Platform
---

# Authorize an Org Using a Browser

Authorize an org with a browser by running a CLI command and entering your credentials in the browser that automatically opens. That’s it!

Use this authorization method when multi-factor authentication (MFA) is enabled on your org, either directly with a username and password or via single sign-on (SSO).

**important:** You must have the **Approve Uninstalled Connected Apps** user permission to complete this task. Org administrators have the permission by default.

1.  Open a terminal (macOS and Linux) or command prompt (Windows).

2.  Run the `org login web` CLI command. We recommend using the `--alias` flag to make it easy to refer to the org later.

    ```nolang
    sf org login web --alias my-org
    ```

    Use the `--set-default` flag if you want the org to be the default for commands that accept the `--target-org` flag. If you’re authorizing a Dev Hub org, use the `--set-default-dev-hub` flag instead. See the [`org login web` command](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_login_web.html) for examples.

3.  In the browser window that opens, sign in to your org with your Salesforce login credentials. Click **Allow**, which allows Salesforce CLI to access to your org.

4.  Close the browser window. Your org is now authorized!

If the URL that you use to log in to your org isn’t the default (`login.salesforce.com`), update your project configuration file (sfdx-project.json). Set the `sfdcLoginUrl` option to your My Domain login URL. For example:

```nolang
"sfdcLoginUrl" : "https://MyDomainName.my.salesforce.com"
```

This example is for a sandbox.

```nolang
"sfdcLoginUrl" : "https://MyDomainName--SandboxName.sandbox.my.salesforce.com"
```

Alternatively, you can use the `--instance-url` flag of `org login web` to specify the URL. This value overrides the login URL you specified in the sfdx-project.json file. For example:

```nolang
sf org login web --alias my-hub-org --instance-url https://exciting.sandbox.my.salesforce.com
```

**note:** We recommend that you use your enhanced My Domain login URL, as it isn’t affected by org migrations that change your org’s Salesforce instance. Be sure you use the version that ends in `my.salesforce.com` instead of the URL you see in Lightning Experience (`.lightning.force.com`). To verify the valid My Domain URL, from Setup, enter `My Domain` in the Quick Find box, then select **My Domain**.

The orgs you authorize for Salesforce CLI are required to have either an external client app (preferred) or a connected app. We provide a default connected app called `Salesforce CLI`. If you need more security or control, such as specifying IP ranges, create your own external client app or connected app (only if you need to create scratch orgs or sandboxes). You can also [configure the default connected app](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-default-conn-app.md) to be more secure.

**See Also**

- [_Salesforce CLI Command Reference_: org login web](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org.html)
- [Create an External Client App in Your Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-eca.md)
- [Create a Connected App in Your Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-connected-app.md)
- [Use the Default Connected App Securely](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-default-conn-app.md)
- [Salesforce DX Project Configuration](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-ws-config.md)
- [_Salesforce Help_: Enhanced Domains](https://help.salesforce.com/s/articleView?id=products.domain_name_enhanced.htm&type=5)
- [_VS Code Command_: SFDX: Authorize an Org, SFDX: Authorize a Dev Hub](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/default-org.html)
