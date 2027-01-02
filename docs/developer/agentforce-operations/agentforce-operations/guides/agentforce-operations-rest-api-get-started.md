---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a267c56472cfc729cb0dba36c62713521528eaf94cefb909e6f8b96ce4005845
title: Get Started with the Regrello REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-operations/agentforce-operations/guides/agentforce-operations-rest-api-get-started.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforce-operations/guide/agentforce-operations-rest-api-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9a8832ee69a68a21863f563218566f6d9a4c6413894296257890c8a386782d5
products:
  - Salesforce Platform
---
# Get Started with the Regrello REST API

Use the Regrello REST API to access and manage workspace resources, such as blueprints, workflows, and users. This guide shows you how to set up authentication and make an API call.

## Prerequisites

Before you begin:

- You have an active Regrello workspace.
- You have an Admin role in your Regrello workspace.

## Overview

All REST API calls to your Regrello workspace require two values: an OAuth access token and a workspace UUID. Get the OAuth access token by using a service account's client ID and client secret. Access tokens expire after 2 hours. Find your workspace UUID in your browser's developer tools.

This guide walks you through:

1. Creating a service account and saving its credentials
2. Finding your workspace UUID
3. Requesting an OAuth access token
4. Making your first API call

## Create a Service Account

A service account is a dedicated API-only user in your Regrello workspace. Unlike a regular user account, a service account authenticates programmatically by using a client ID and client secret rather than a username and password. To create the account, use your admin session credentials. After you create it, you use the service account's client ID and client secret to request OAuth access tokens for all REST API calls.

1. Log in to your Regrello Admin page.

![Regrello Admin Page](https://developer.salesforce.com/docs/media/1admin.png)

2. Select the **Add or update** button in the People tab.

![Regrello Create Service Account Modal](https://developer.salesforce.com/docs/media/2Invite_people.png '{"class": "image-xl"}')

3. Select **Create a service account** and **Continue**.

![Regrello Create Service Account Modal](https://developer.salesforce.com/docs/media/3Create_service_account.png '{"class": "image-xl"}')

4. Configure the Service Account, and click **Create**.

![Regrello Service Account Created Modal](https://developer.salesforce.com/docs/media/4Service_account_created.png '{"class": "image-xl"}')

**important:** Immediately save your service account's `clientId` and `clientSecret` credentials somewhere safe. Your credentials are only available from this screen and are never accessible again. Salesforce recommends using Keyring or a Password Manager to safely store your credentials.

5. To view and manage your workspace's service accounts, in the navigation panel, select **Admin**, click the **People** tab, and use "service-account" as the filter.

   **note:** You can edit a service account's details or deactivate it, but you can't view its client ID or client secret again.

## Find Your Workspace UUID

Every API call requires your workspace UUID.

1. Open your Regrello workspace in a browser.
2. Open your browser's developer tools. Press **F12** (Windows) or **Command+Option+I** (Mac).
3. Click the **Network** tab.
4. Refresh the page.
5. In the filter box, type `CurrentTenantQuery`.

   **tip:** If `CurrentTenantQuery` doesn't appear, refresh the page again while the Network tab is open.

6. Click a `CurrentTenantQuery` request, then click the **Response** tab.
7. Copy the value of the `uuid` field. This string is your workspace UUID.

## Get an Access Token

All calls to the Regrello REST API require a token. Create a token by using the client ID, the client secret, and your workspace UUID. An access token expires after 2 hours.

1. Send a POST request to the token endpoint with your service account credentials and workspace UUID. In the code sample, replace `<your-workspace-uuid>`, `<your-client-id>`, `<your-client-secret>`, and `<your-instance>` with the values for your workspace.

   

   ```bash
curl -X POST \
     -H 'Content-Type: application/x-www-form-urlencoded' \
     --data-urlencode 'grant_type=client_credentials' \
     --data-urlencode 'client_id=<your-client-id>' \
     --data-urlencode 'client_secret=<your-client-secret>' \
     https://<your-instance>.regrello.salesforce.com/oauth/<your-workspace-uuid>/token
```

   

2. Verify your response. A successful response looks like this:

   

   ```json
{
     "access_token": "eyJ...(shortened)",
     "expires_in": 7200,
     "token_type": "Bearer"
   }
```

    

3. Copy the `access_token` value to use in your API calls.

   **note:** Tokens expire after 2 hours.

## Call the API

With your access token and workspace UUID, you're ready to call the API.

1. Call an API endpoint. Every request requires two headers: `Authorization` and `X-Regrello-Workspace-ID`. This example retrieves a list of published blueprints in your workspace. In the code sample, replace `<your-instance>`, `<your-access-token>`, and `<your-workspace-uuid>` with the values for your workspace.

   

   ```bash
curl 'https://<your-instance>.regrello.salesforce.com/api/v1/blueprints' \
     -H "Authorization: Bearer <your-access-token>" \
     -H "X-Regrello-Workspace-ID: <your-workspace-uuid>"
```

   

2. Verify the response. A successful response returns HTTP 200. In the get blueprints list example, the response body looks like this:

   
   ```json
[
      {
      "blueprintUuid": "ckuJA2XGT-Q",
      "description": null,
      "id": 2227,
      "name": "API Example",
      "numberOfStages": 1,
      "type": "COMPANY",
      "versionNumber": 1
      }
   ]
```

   **note:** Pagination details are in the `SFDC-Pagination-Offset`, `SFDC-Pagination-Limit`, `SFDC-Pagination-Total-Count`, and `SFDC-Pagination-Result-Count` response headers.

## See Also

- [Regrello REST API Reference](https://developer.salesforce.com/docs/platform/agentforce-operations/references/agentforce-operations-rest)
