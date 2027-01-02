---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2762cd3c775a1937d3fda489e84a1b51ce7251125f7090282f66caf74105229
title: Create an External Client App in Your Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-eca.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-eca.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0738e6a7de1892c2b1122df8fd7e88c09f830b825d563d4f541e5305b3f28d91
products:
  - Salesforce Platform
---

# Create an External Client App in Your Org

Salesforce CLI requires an external client app in the org that you're authorizing. An external client app is a packageable framework that enables a third-party application (Salesforce CLI) to integrate with Salesforce by using APIs and security protocols. We provide a default connected app when you authorize an org with the `org login web` command. For extra security, you can create your own external client app in your org by using Setup and configure it with the settings of your choice. You're required to create an external client app when authorizing the org with the `org login jwt` command.

**important:** If you're authorizing a Dev Hub org and plan to create scratch orgs or sandboxes with the `org create scratch|sandbox` commands, then you [create a connected app instead](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-connected-app.md).

In the next task, the steps marked _(Required for JWT)_ are required only if you’re creating an external client app to use with the `org login jwt` command. In this case, you also need a file that contains a digital certificate, such as `server.crt`. You can use your own private key and certificate issued by a certification authority. Or you can use OpenSSL to create a key and a self-signed digital certificate. See [Create a Private Key and Self-Signed Digital Certificate](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-key-and-cert.md).

The steps marked _(Required for JWT)_ are optional if you’re creating an external client app to use with `org login web`.

1.  Log in to your org.

2.  From the Quick Find box in Setup, enter `App Manager`, then click **App Manager**.

3.  Click **New External Client App**.

4.  Update the [basic information](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm) as needed, such as the external client app name and your contact email address.

5.  Under **API (Enable OAuth Settings)**, click **Enable OAuth**.

6.  Under **App Settings**, in the **Callback URL** box, enter `http://localhost:1717/OauthRedirect`.

    If port 1717 (the default) is already in use on your local machine, specify an available one instead. Then update your sfdx-project.json file by setting the `oauthLocalPort` property to the new port. For example, if you set the callback URL to `http://localhost:1919/OauthRedirect`:

    ```nolang
    "oauthLocalPort" : "1919"
    ```

7.  In the **OAuth Scopes** section, select these scopes:


    -   **Manage user data via APIs (api)**
    -   **Manage user data via Web browsers (web)**
    -   **Perform requests at any time (refresh_token, offline_access)**

8.  _(Required for JWT)_ In the **Flow Enablement** section, select **Enable JWT Bearer Flow**.

9.  _(Required for JWT)_ Click **Upload Files** and upload the file that contains your digital certificate, such as server.crt.

10. Click **Create**.

    The basic external client app is created and enabled, and you see the page to manage your new external client app. However, you must further configure the external client app to use it with Salesforce CLI.

11. Click **Edit**.

12. _(Required for JWT, including substeps)_ Click the **Policies** tab.


    1.  Open **OAuth Policies**.

    2.  In the **Plugin Policies** section, set **Permitted Users** to `Admin approved users are pre-authorized`.

    3.  Click **OK**.

    4.  In the **App Policies** section, select the profiles that are pre-authorized to use this external client app. Similarly, select the permission sets. Create the profiles or permission sets if necessary.

13. If not currently there, click the **Policies** tab.

14. In the **App Authorization** section, under **OAuth Policies**, click **Expire refresh token after a specific time**.

15. In the **Refresh Token Validity Period** box, enter `90`. For **Refresh Token Validity Unit**, select `Day(s)`.

    Setting a maximum of 90 days for the refresh token expiration is a security best practice. To continue running CLI commands against an org whose refresh tokens have expired, reauthorize it with the `org login web` or `org login jwt` command.

16. In the **Session Timeout in Minutes** box, enter `15`.

    Setting a timeout for access tokens is a security best practice. Salesforce CLI automatically handles an expired access token by referring to the refresh token.

17. Click **Save**.

    Your external client app is ready to use.

## Get and Use the Consumer Key and Secret

When you're ready to run one of the `org login` commands that uses this external client app, follow these steps to get the consumer key and secret:

1.  Log in to your org.

2.  From the Quick Find box in Setup, enter `App Manager`, and then click **External Client App Manager**.

3.  Click your external client app.

4.  Click the **Settings** tab.

5.  Open **OAuth Settings** and click **Consumer Key and Secret**.

    The **Verify Your Identiy** web page opens.

6.  Check your email for a verification code, and then copy and paste the code in the **Verify Your Identity** web page.

7.  Click **Verify**.

8.  Click **Copy** next to **Consumer Key**.

    Depending on whether you've specified that it's required, also copy the **Consumer Secret**.

To use the consumer key, use the `--client-id` flag of the `org login` commands. For example, if your consumer key is 04580y4051234051 and you’re authorizing a Dev Hub org by logging into it from a browser, run this command in a terminal (macOS and Linux) or command prompt (Windows):

```nolang
sf org login web --client-id 04580y4051234051 --set-default-dev-hub --alias my-hub-org
```

If you specified in the external client app that the Web Server Flow requires a client (consumer) secret, the command prompts you for it. The command then opens the login page for you to add your org credentials.

See the reference for [`org login web`](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_login_web.html) and [`org login jwt`](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_login_jwt.html) for more examples.
