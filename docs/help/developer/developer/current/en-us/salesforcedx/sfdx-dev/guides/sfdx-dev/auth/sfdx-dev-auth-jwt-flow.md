---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93f6ddbb2e652a61064f4f89bd32a158be49ffd83ffae9f679b82e25c3abe344
title: Authorize an Org Using the JWT Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-jwt-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-jwt-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ed559595f08cb240036ce31721a7e0a0562dfa32b255a13c12b7a0330a984b8
products:
  - Salesforce Platform
---

# Authorize an Org Using the JWT Flow

Use the JWT flow to authorize an org in continuous integration (CI) environments, which are fully automated and don’t support the human interactivity of logging into a browser.

The JWT flow requires a digital certificate, also called a digital signature, to sign the JWT request. You can use your own certificate or create a self-signed certificate using OpenSSL.

**important:** If your org is configured with high assurance (stepped up) authentication, Salesforce prompts the user to verify their identity. This verification process means that you can’t use the JWT flow and Salesforce CLI for headless authentication.

1.  If you don’t have your own private key and digital certificate, you can use [OpenSSL to create the key and a self-signed certificate](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-key-and-cert.md).

    It’s assumed in this task that your private key file is named server.key and your digital certificate is named server.crt.

2.  [Create an external client app and configure it for Salesforce DX](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-eca.md#create-an-external-client-app-in-your-org).

    This task includes uploading the server.crt digital certificate file. Make note of the consumer key when you finish configuring the external client app because you need it later.

    **important:** If you're authorizing a Dev Hub org and plan to create scratch orgs or sandboxes with the `org create scratch|sandbox` commands, then you must [create a connected app instead](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-connected-app.md) of an external client app.

3.  Open a terminal (macOS and Linux) or command prompt (Windows).

4.  Run the `org login jwt` CLI command. We recommend using the `--alias` flag to make it easy to refer to the org later.

    Specify the consumer key from your external client app or connected app with the `--client-id` flag, the path to the private JWT key file (server.key), and the username for your org. For example:

    ```nolang
    sf org login jwt --client-id 04580y4051234051 --jwt-key-file /Users/jdoe/JWT/server.key --username jdoe@myorg.com --alias my-hub-org
    ```

    Use the `--set-default` flag if you want the org to be the default for commands that accept the `--target-org` flag. If you’re authorizing a Dev Hub org, use the `--set-default-dev-hub` flag instead. See the [`org login jwt` command](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_login_jwt.html) for examples.

You can authorize a scratch org using the same consumer key and private key file that you used to authorize its associated Dev Hub org. See [Authorize a Scratch Org Using the JWT Flow](#authorize-a-scratch-org-using-the-jwt-flow)

If the URL that you use to log in to your org isn’t the default (`login.salesforce.com`), update your project configuration file (sfdx-project.json). Set the `sfdcLoginUrl` option to your enhanced My Domain login URL. For example:

```nolang
"sfdcLoginUrl" : "https://MyDomainName.my.salesforce.com"
```

This example is for a sandbox.

```nolang
"sfdcLoginUrl" : "https://MyDomainName--SandboxName.sandbox.my.salesforce.com"
```

Alternatively, you can use the `--instance-url` flag of the `org login jwt` command to specify the URL. This value overrides the login URL you specified in the sfdx-project.json file. For example:

```nolang
sf org login jwt --client-id 04580y4051234051 --jwt-key-file /Users/jdoe/JWT/server.key --username jdoe@myorg.com --alias my-hub-org --instance-url https://mydomain--mysandbox.sandbox.my.salesforce.com
```

**note:** We recommend that you use your My Domain login URL, because it isn’t affected by org migrations that change your org’s Salesforce instance. Be sure you use the version that ends in `my.salesforce.com` instead of the URL you see in Lightning Experience (`.lightning.force.com`). To verify the valid My Domain URL, from Setup, enter `My Domain` in the Quick Find box, then select **My Domain**.

**See Also**

- [_Salesforce CLI Command Reference_: org login jwt](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org.html)
- [Create a Private Key and Self-Signed Digital Certificate](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-key-and-cert.md)
- [Create a Connected App in Your Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-connected-app.md)
- [Salesforce DX Project Configuration](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-ws-config.md)
- [_Salesforce Help_: Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced.htm&type=5)

## Authorize a Scratch Org Using the JWT Flow

If you authorized your Dev Hub org using the `org login jwt` command, you can use the same digital certificate and private key to authorize an associated scratch org. This method is useful for continuous integration (CI) systems that must authorize scratch orgs after creating them, but don’t have access to the scratch org’s access token.

Before you begin, we assume that:

- You previously authorized your Dev Hub org with the `org login jwt` command.
- The private key file you used when authorizing your Dev Hub org is accessible and in `/Users/jdoe/JWT/server.key`.
- You’ve created a scratch org and have its administration user’s username, such as test-wvkpnfm5z113@example.com.
- You know the scratch org’s instance URL. If you don’t know it, you can query your Dev Hub org. For example:

  ```nolang
  sf data query --target-org my-dev-hub --query "SELECT SignupUsername,LoginUrl FROM ScratchOrgInfo WHERE SignupUsername='test-wvkpnfm5z113@example.com'"
  ```

1.  Copy the consumer key from the external client app (or connected app) that you created in your Dev Hub org.


    1.  Log in to your Dev Hub org.

    2.  From Setup, enter `App Manager` in the Quick Find box to get to the Lightning Experience App Manager.

    3.  Locate the external client app (or connected app) in the apps list, then click the dropdown menu on the right side, and select **View**.

    4.  In the API (Enable OAuth Settings) section, click **Manage Consumer Details**

        If prompted, verify your identity by entering the verification code that was automatically sent to your email address.

    5.  Copy the Consumer Key to your clipboard. The consumer key is a long string of numbers, letters, and characters, such as 3MVG9szVa2Rx_sqBb444p50Yj (example shortened for clarity.)

2.  Open a terminal (macOS and Linux) or command prompt (Windows).

3.  Run the `org login jwt` CLI command. The `--client-id` and `--jwt-key-file` flag values are the same as when you ran the command to authorize a Dev Hub org. Set `--username` to the scratch org’s admin username and set `--instance-url` to the scratch org’s instance URL, such as `https://energy-enterprise-2539-dev-ed.scratch.my.salesforce.com`. For example:

    ```nolang
    sf org login jwt --client-id 3MVG9szVa2Rx_sqBb444p50Yj \
    --jwt-key-file /Users/jdoe/JWT/server.key --username test-wvkpnfm5z113@example.com \
    --instance-url https://energy-enterprise-2539-dev-ed.scratch.my.salesforce.com
    ```

    If you get an error that the user isn’t approved, it means that the scratch org information hasn’t yet been replicated. Wait a short time and try again.

**note:** If your scratch org is running on Hyperforce and the `--username` value of `org login jwt` is a non-admin scratch org user, you can’t use your Dev Hub’s digital certificate and private key. To authorize the scratch org in this scenario, follow the standard JWT flow steps.

**See Also**

- [Authorize an Org Using the JWT Flow](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-jwt-flow.md)
- [_Salesforce Help_: Connected Apps](https://help.salesforce.com/articleView?id=connected_app_overview.htm)
- [Create Scratch Orgs](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-create.md)
