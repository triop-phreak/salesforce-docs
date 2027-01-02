---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43d4c1ce0cdddec85df38c8f5e8dae48bbdc01897b4b3ef208a249ad8ce67eba
title: Prepare Your Microsoft Teams Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftteams/c360-a-prepare-microsoftteams-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-microsoftteams-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ce3068e2c6bde4f9742fac50eae4b8c8034c1bac7049d9dc76cec332da3d24f
products:
  - Data 360
---
# Prepare Your Microsoft Teams Connection (Beta)

To set up your Microsoft Teams connection with Data 360, configure an app registration in the Microsoft Azure Portal.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Step 1: Register an App in Microsoft Entra ID

1. Sign in to the [Microsoft Azure Portal](https://portal.azure.com).
2. Navigate to **Microsoft Entra ID**, then select **App registrations**.
3. Click **New registration**.
4. Enter a name for the application.
5. For **Supported account types**, select the appropriate option for your organization.
6. For **Redirect URI**, select **Web** and enter the Callback URL from your Authentication Provider in Salesforce Setup.
7. Click **Register**.

## Step 2: Note Your Application Credentials

After registration, note the following values from the app's **Overview** page:

- **Application (client) ID:**
- **Directory (tenant) ID:**

## Step 3: Create a Client Secret

1. In the app registration, navigate to **Certificates & Secrets**.
2. Click **New client secret**.
3. Enter a description and set an expiration period.
4. Click **Add**.
5. Copy the **Value** of the client secret immediately. You can't view it again after you leave the page.

## Step 4: Add API Permissions

1. In the app registration, navigate to **API permissions**.
2. Click **Add a permission**.
3. Select **Microsoft Graph**.
4. Select **Delegated permissions**.
5. Add the following permissions:
   - `AppCatalog.Read.All`
   - `AppCatalog.ReadWrite.All`
   - `Directory.Read.All`
   - `Group.Read.All`
   - `Group.ReadWrite.All`
   - `offline_access`
   - `User.Read`
   - `User.Read.All`
6. Click **Add permissions**.
7. Click **Grant admin consent for [your organization]** to apply the permissions.

## Next Step

- [Create External Credentials for the Microsoft Teams Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftteams-cred.md)
