---
product: Agent Fabric
---

# Configure Salesforce LLM Credentials for Model Proxies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To route Model Proxy traffic to Salesforce-hosted models, such as Claude Opus 4.8 or GPT-5,
configure your Salesforce org so Model Proxy can authenticate with OAuth 2.0 client credentials.
Create an integration user, a permission set, and an external client app. Then use the app’s
consumer key and consumer secret to configure the **Salesforce LLM** provider in a Model Proxy
route.

Model Proxy calls the Salesforce Models API as the integration user. Model Proxy requests the access
token.

## Before You Begin

Before getting started, make sure you have:

- A Salesforce org with access to the Salesforce Models API

- Salesforce administrator access to the org

- The **Salesforce Integration** user license available in the org

  If the license or the **Minimum Access - API Only Integrations** profile isn’t available, contact
  your Salesforce account team.

- Your Salesforce org’s My Domain name, for example, `mycompany` in
  `https://mycompany.my.salesforce.com`

## Create the Integration User

Create the Salesforce user that Model Proxy runs as when it calls the Models API.

1.  From Setup, in the Quick Find box, enter `Users`, and then select **Users**.

2.  Click **New User**.

3.  Configure the account details:

    1.  **First Name** and **Last Name**: Enter a descriptive name, for example, `Model Proxy` and
        `Integration`.

    2.  **Alias**: Enter a short alias, for example, `mpint`.

    3.  **Email**: Enter an administrator mailbox that someone monitors.

    4.  **Username**: Enter a unique username in email format, for example,
        `model.proxy.integration@example.com`.

4.  Configure the license and profile:

    1.  **User License**: Select **Salesforce Integration**.

    2.  **Profile**: Select **Minimum Access - API Only Integrations**.

    3.  **Active**: Select this checkbox.

    4.  **Role**: Leave this field blank unless your org requires a role.

5.  Complete the required locale, time zone, and language fields.

6.  Click **Save**.

7.  Open the integration user record again and confirm that the user is active and has the correct
    license and profile.

8.  Copy the exact **Username**. You need it when you configure the external client app policies.

## Create and Assign the Permission Set

Create a permission set that authorizes the integration user to use the external client app.

1.  From Setup, in the Quick Find box, enter `Permission Sets`, and then select **Permission Sets**.

2.  Click **New**.

3.  Configure the permission set:

    1.  **Label**: Enter a label, for example, `Model Proxy LLM Access`.

    2.  **API Name**: Accept the generated name, for example, `Model_Proxy_LLM_Access`.

    3.  **License**: Select **\--None--**.

    4.  **Session Activation Required**: Leave this checkbox cleared.

4.  Click **Save**.

5.  Select **System Permissions**, select **Edit**, confirm that **API Enabled** is selected, and
    save your changes.

    The **Minimum Access - API Only Integrations** profile also grants this permission.

6.  Click **Manage Assignments**, and then click **Add Assignment**.

7.  Select the integration user, select **Next**, and assign the permission set.

8.  Confirm that the integration user appears in **Current Assignments**.

Don’t add object permissions, **Modify All Data**, or administrator permissions to this permission
set. Model Proxy doesn’t need them.

## Create the External Client App

Create the external client app that Model Proxy uses to request access tokens for the integration
user.

1.  From Setup, in the Quick Find box, enter `External Client App Manager`, and then select
    **External Client App Manager**.

2.  Click **New External Client App**.

3.  Configure the basic information:

    1.  **External Client App Name**: Enter a name, for example, `Model Proxy LLM`.

    2.  **API Name**: Accept the generated name, for example, `Model_Proxy_LLM`.

    3.  **Contact Email**: Enter an administrator mailbox that someone monitors.

    4.  **Distribution State**: Select **Local**.

4.  Configure the OAuth settings:

    1.  Select **Enable OAuth**.

    2.  **Callback URL**: Enter `https://login.salesforce.com/services/oauth2/success`.

        Salesforce requires a callback URL to register the app. The client credentials flow doesn’t
        use a browser redirect, so Model Proxy never calls this URL.

    3.  **Selected OAuth Scopes**: Add **Access the Salesforce API Platform (sfap\_api)**.

    4.  Under **Flow Enablement**, select **Enable Client Credentials Flow**.

    5.  Under **Security**, select **Issue JSON Web Token (JWT)-based access tokens for named
        users**.

        The Models API requires JWT-based access tokens. Don’t confuse this setting with **Enable
        JWT Bearer Flow**, which Model Proxy doesn’t use.

    6.  Keep the default values for the other security settings.

5.  Click **Create**.

## Configure the External Client App Policies

Authorize the integration user and set it as the user the app runs as.

1.  From **External Client App Manager**, open the external client app that you created, and then
    select the **Policies** tab.

2.  Click **Edit**.

3.  Expand **App Policies**. In **Selected Permission Sets**, add the permission set you created,
    for example, **Model Proxy LLM Access**. Leave **Selected Profiles** empty.

4.  Expand **OAuth Policies**, and configure these settings:

    1.  **Permitted Users**: Select **Admin approved users are pre-authorized**.

    2.  Select **Enable Client Credentials Flow**.

    3.  **Run As (Username)**: Enter the exact username of the integration user.

    4.  **IP Relaxation**: Keep **Enforce IP restrictions**.

    5.  Keep the default session timeout for named-user JWT-based access tokens.

5.  Click **Save**.

6.  Open the **Policies** tab again and confirm your settings.

## Get the Consumer Key and Consumer Secret

1.  From **External Client App Manager**, open the external client app that you created, and then
    select the **Settings** tab.

2.  Expand **OAuth Settings**, and then click **Consumer Key and Secret**.

3.  If Salesforce prompts you, verify your identity.

4.  Copy the **Consumer Key** and **Consumer Secret**.

    Store the consumer secret in a secure location, such as a vault that you’ve connected to
    Anypoint Platform. For more information, see
    [Use Credentials Stored in External Vaults](vaults-manage).

## Configure the Model Proxy Route

When you [create or edit a Model Proxy](model-proxy-create-model-proxy#create-a-model-proxy), select
**Salesforce LLM** as the route’s provider, select **OAuth 2.0 client credentials** as the
authentication type, and enter these values:

<table><colgroup><col> <col></colgroup><thead><tr><th>Model Proxy Field</th><th>Value</th></tr></thead><tbody><tr><td><p><strong>Client ID</strong></p></td><td><p>The external client app’s consumer key.</p></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><p>The external client app’s consumer secret. Select <strong>Static</strong> to enter the secret directly or <strong>From vault</strong> to use a secret from your vault.</p></td></tr><tr><td><p><strong>Token URL</strong></p></td><td><p><code>https://{org}.my.salesforce.com/services/oauth2/token</code>, where <code>{org}</code> is your Salesforce org’s My Domain name.</p></td></tr><tr><td><p><strong>Scopes</strong></p></td><td><p>Leave this field blank. The access token includes the scopes selected in the external client app.</p></td></tr></tbody></table>

The `sfap_api` scope grants access to the Salesforce API Platform. It doesn’t restrict the
credential to specific models. To control which models consumers can use, configure your Model Proxy
routes and policies. For more information, see [Apply Model Proxy Policies](model-proxy-policies).

## See Also

- [Create Model Proxies](model-proxy-create-model-proxy)

- [Salesforce Models API Authentication](https://developer.salesforce.com/docs/ai/agentforce/guide/models-api-authentication.html)
