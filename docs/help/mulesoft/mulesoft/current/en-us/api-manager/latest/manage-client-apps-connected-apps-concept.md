---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f9767c26b513f3d6742b5997dd31ece446e060203790f4e6bcdd6cc36267985d
title: Creating Client Applications with the Connected App Feature
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/manage-client-apps-connected-apps-concept.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/manage-client-apps-connected-apps-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 46c3904d3e66e641457b1c56ed8abd5aad9c2e32c797cfb67bbfbd0e06377a78
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
keywords: grant access, api, contracts
---

# Creating Client Applications with the Connected App Feature

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For automation use cases, you can use the Connected App feature to create and manage client
applications.

Connected apps help users delegate their access without sharing sensitive credentials or giving full
control of their applications to third parties. Actions taken by connected apps are audited, and
users can revoke access at any time.

## Creating a Connected App

To create a connected app, see
[Anypoint Platform Connected Apps for Developers](https://docs.mulesoft.com/access-management/connected-apps-developers).

When you create the connected app to manage client applications, ensure that you:

1.  Select **App acts on its own behalf (client credentials)** for **Type**.

2.  Add the **Application Creator** scope.

3.  Select your root organization for the **Business Group** associated with the **Application
    Creator** scope.

The new connected app can now create client applications and manage the client applications that it
creates.

## Client Application Management

When a connected app creates a client application, the owner of the connected app is the owner of
the new client application. The owner can add additional users as owners by using API Manager.

The connected app can manage the client application it created, and can perform the following
actions:

- Add users as client application owners

- Request access to an API instance

- Request a tier change

- Reset a client applications secret

You can’t add a connected app as an owner of a client application. Connected apps can only manage
the client applications they create.

## Creating a Client Application with the API Manager API

After creating your connected app, you can make requests to the API Manager API to create and manage
client applications.

This section only demonstrates how to create a client application. For more information about the
API Manager API requests to manage client applications, see
[API Manager API Documentation](https://dev-portal.mulesoft.com/apis/api-manager.html).

To create a client application with the API Manager API:

1.  Collect the following information to obtain your Authorization Token:

    - `<connected-app-client-id>`: **Id** of your connected app

    - `<connected-app-client-secret>`: **Secret** of your connected app

2.  Execute the following request to obtain your Authorization Token after replacing the
    placeholders with the following:

    ```ssh
    curl --location --request POST 'https://anypoint.mulesoft.com/accounts/api/v2/oauth2/token' \
    --header 'Content-Type: application/json' \
    --data-raw '{
     "grant_type": "client_credentials",
     "client_id": "<connected-app-client-id>",
     "client_secret": "<connected-app-client-secret>"
    }'
    ```

3.  Collect the following information to create your client application:

    - `<your-org-id>`: **Organization ID** for the organization where you want to create the
      connected app

    - `<instance-id>`: API instance ID of the API instance you’re creating a client application for

    - Client Application parameters:

      - `name`: Name of the application

      - `description`: Description of the application

      - `url`: URL of the application

      - `redirectURI`: An array of redirect Uris

      - `grantTypes`: An array of Grant Types, for example: `"password"`, `"implicit"`,
        `"client_credentials"`, `"authorization_code"`, and `"refresh_token"`

      - `apiEndpoints`: “true” or “false” value indicating whether to automatically register the
        redirect URIs.

4.  Execute the following request to create your client application after replacing the placeholders
    with the following:

    ```ssh
    curl --X POST 'https://anypoint.mulesoft.com/apiplatform/repository/v2/organizations/<your-org-id>/applications?apiVersionId=<instance-id>' \
    --header 'Authorization: bearer <anypoint_token>' \
    --header 'Content-Type: application/json' \
    --data '{
         "redirectUri": ["http://example.com/"],
         "apiEndpoints": false,
         "name": "Sample Client Apps Name",
         "description": "Create this App for Sample Client Apps via API 1",
         "url": "https://www.example.com/app-test1"
    } '
    ```

## See Also

- [Request Access to API Instances from Exchange](https://docs.mulesoft.com/exchange/to-request-access)

- [Remove API Instance Contracts](https://docs.mulesoft.com/api-manager/latest/remove-client-app-latest-task)

- [Obtain Client ID and Client Secret Credentials of a Client Application](https://docs.mulesoft.com/api-manager/latest/access-client-app-id-task)
