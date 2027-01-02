---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61b472db6f7774507c678cb3c7887fa7d1905b9f94561730c184f968fc8f09aa
title: Create External Credentials for the Microsoft Dynamics 365 Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftdynamics365/c360-a-microsoftdynamics365-cred.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftdynamics365-cred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fae70a48b43a5dcbe361114f22938ecea4746f6fe6a13758aa655dea214a1c6
products:
  - Data 360
---
# Create External Credentials for the Microsoft Dynamics 365 Connector (Beta)

To ingest data from Microsoft Dynamics 365 to Data 360, create external and named credentials. These steps apply to Dynamics 365 CRM editions.

Before you begin, [prepare a Microsoft Dynamics 365 connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-microsoftdynamics365-connection.md).

## Create an External Credential and a Named Credential

1. From Setup, in the Quick Find box, enter `Named Credentials`, and then select **Named Credentials**.

   ![Named Credentials page](https://developer.salesforce.com/media/NamedCred_13Aug2024.png)

2. On the **External Credentials** tab, click **New**.

   1. Enter a label and name for the external credential. The name can't contain spaces. You can use underscores.
   2. For **Authentication Protocol**, select **OAuth 2.0**.
   3. For **Authentication Flow Type**, select **Browser Flow**.
   4. For **Scope**, enter the same value as **Default Scopes** on the Auth Provider. For example, enter `offline_access https://my-org.crm.dynamics.com/user_impersonation`.
   5. For **Identity Provider**, select **Auth Provider**, and then select the Auth Provider that you created.
   6. Click **Save**.

3. Under **Principals**, click **New**.

   1. Enter a parameter name. You can include spaces.
   2. For **Identity Type**, select **Named Principal**.
   3. Set the **Sequence Number** to `1`.
   4. Leave **Scope** blank. The principal inherits the scope from the external credential.
   5. Click **Save**.
   6. From the principal's Actions menu, select **Authenticate**. Follow the Microsoft authentication flow. After authentication, the status changes to **Configured**.

      If you change a scope, authenticate the principal again. The stored token retains its previous scope until you authenticate again.

4. On the **Named Credentials** tab, click **New**.

   1. Enter a label and name. The name can't contain spaces. You can use underscores.
   2. For **URL**, enter your Dynamics 365 environment URL, such as `https://my-org.crm.dynamics.com`. Don't add an `/api` path.
   3. Select **Enabled for Callouts** and **Generate Authorization Header**.
   4. For **External Credential**, select the external credential that you created.
   5. Click **Save**.

## Give Users Access to the Principal

1. From Setup, in the Quick Find box, enter `Permission Sets`, and then select **Permission Sets**.
2. Create a permission set.
3. Under **Apps**, select **External Credential Principal Access**, and then click **Edit**.
4. Add the principal that you created, and click **Save**.
5. Click **Manage Assignments**, and then click **Add Assignment**. Select the users who create or run the connection, including the Data 360 admin user.

## Troubleshooting

| Symptom                                         | Likely cause and resolution                                                                                                                                            |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `401 Unauthorized` when you test the connection | The scope host, named credential URL, or connection URL doesn't match your Dynamics 365 environment URL. Update the values, and then authenticate the principal again. |
| The connection fails after about an hour        | Add `offline_access` to the Entra app permissions and the OAuth scope. Then authenticate the principal again.                                                          |
| `AADSTS65001` consent required                  | Ask an Entra admin to grant admin consent for the app permissions.                                                                                                     |
| `AADSTS50011` redirect URI mismatch             | Add the Auth Provider Callback URL as a Web redirect URI in the Entra app registration.                                                                                |
| PKCE or `code_verifier` error                   | Clear **Use Proof Key for Code Exchange (PKCE)** on the Auth Provider.                                                                                                 |
| The principal remains Not Configured            | Assign the permission set to your user, and then select **Authenticate** from the principal's Actions menu.                                                            |
| Invalid client secret                           | Use the secret Value, not the secret ID. Also confirm that the client secret hasn't expired.                                                                            |

## Next Step

- [Set Up a Microsoft Dynamics 365 Connection (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftdynamics365-connection.md)

## See Also

- [Prepare a Microsoft Dynamics 365 Connection (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-microsoftdynamics365-connection.md)
