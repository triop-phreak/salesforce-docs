---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5d18d85667e688ab9c5b3e2ae51fb802d827b501358dd3897df9810a8c01342
title: Prepare a Microsoft Dynamics 365 Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftdynamics365/c360-a-prepare-microsoftdynamics365-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-microsoftdynamics365-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d42604aad506fe7bd308b5ce4e23ee7a288e174d5dd46f989c511e3f7e803a2e
products:
  - Data 360
---
# Prepare a Microsoft Dynamics 365 Connection (Beta)

Before you create external credentials for Microsoft Dynamics 365, register a Microsoft Entra ID app and create an Auth Provider. These steps apply to Dynamics 365 CRM editions.

## Before You Begin

- Identify your Dynamics 365 environment URL, such as `https://my-org.crm.dynamics.com`. Use this URL consistently in the OAuth scope, named credential, and connection settings.
- Gather Salesforce admin permissions to create authentication providers, external credentials, named credentials, and permission sets.

## Register an App in Microsoft Entra ID

1. Sign in to the [Microsoft Azure portal](https://portal.azure.com). Search for **App registrations**, and then click **New registration**.
2. Enter a name for the app. For **Supported account types**, select **Accounts in this organizational directory only**. Leave **Redirect URI** blank, and click **Register**.
3. On the app's **Overview** page, record the **Application (client) ID** and **Directory (tenant) ID**.
4. Select **Certificates & secrets**, and then click **New client secret**. Copy the secret **Value** when you create it. Don't use the secret ID.
5. Select **API permissions**, and then click **Add a permission**.
6. Add these delegated permissions:

   - Microsoft Graph: `offline_access`
   - Dynamics CRM: `user_impersonation`

7. Click **Grant admin consent for _your tenant_**. Confirm that both permissions have a **Granted** status.

## Create an Auth Provider

1. From Setup, in the Quick Find box, enter `Auth. Providers`, and then select **Auth. Providers**.
2. Click **New**, and select **Open ID Connect**. Don't select the Microsoft provider type.
3. Enter a name and URL suffix for the provider.
4. Enter these values.

   | Field                                      | Value                                                                                       |
   | ------------------------------------------ | ------------------------------------------------------------------------------------------- |
   | **Consumer Key**                           | The Application (client) ID from the Entra app registration.                                |
   | **Consumer Secret**                        | The client secret Value from the Entra app registration.                                    |
   | **Authorize Endpoint URL**                 | `https://login.microsoftonline.com/<tenant-id>/oauth2/v2.0/authorize?prompt=select_account` |
   | **Token Endpoint URL**                     | `https://login.microsoftonline.com/<tenant-id>/oauth2/v2.0/token`                           |
   | **User Info Endpoint URL**                 | Leave blank.                                                                                |
   | **Use Proof Key for Code Exchange (PKCE)** | Clear this checkbox.                                                                        |
   | **Default Scopes**                         | `offline_access <your-dynamics-environment-url>/user_impersonation`                         |
   | **Send access token in header**            | Select this checkbox.                                                                       |

5. Replace `<tenant-id>` with the Directory (tenant) ID. Replace `<your-dynamics-environment-url>` with your Dynamics 365 environment URL. The `user_impersonation` scope must use this environment URL as its prefix. A generic Microsoft URL can return a token that Dynamics 365 rejects with a `401` error. Separate the scopes with one space.
6. Click **Save**. In the **Salesforce Configuration** section, copy the **Callback URL**.

## Add the Callback URL to the Entra App

1. In the Entra app registration, select **Authentication**.
2. Click **Add a platform**, select **Web**, and then add a Web redirect URI.
3. Paste the Callback URL that you copied from the Auth Provider, and then click **Configure**.

## Test the Auth Provider

On the Auth Provider detail page, open the **Test-Only Initialization URL** in a browser and sign in with your Microsoft account. If sign-in succeeds, the app registration, endpoints, and scopes are configured correctly.

## Next Step

- [Create External Credentials for the Microsoft Dynamics 365 Connector (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftdynamics365-cred.md)
