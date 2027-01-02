---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 990836310c10388bee9ee296586b6ee8220a184eb77cd0cef105f9c926ce2500
title: Point of Sale API Developer Guide for Hyperforce Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/external-api-access-guide-for-hyperforce-users.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/external-api-access-guide-for-hyperforce-users.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de03a6e7111817b69f8a101fa6e7667eec8a352724f5ec6c6102e7318a0033f0
products:
  - Retail
---
# Point of Sale API Developer Guide for Hyperforce Users

Accessing Point of Sale APIs externally from Hyperforce involves a secure, token-based authentication process. This guide outlines the steps required to generate a JSON Web Token (JWT) and invoke the Point of Sale API.

**note:** For a comprehensive list of APIs and SPIs, see [Point of Sale API Specifications](https://developer.salesforce.com/docs/commerce/retail-cloud/references/about-retail-cloud-api/about.html).

## Configuration and Setup

### Step 1: Configure External Client App

Create an External Client App with OAuth and JWT enabled. See [Create a Local External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm) in _Salesforce Help_.

#### Required OAuth Scopes

When you create the External Client App, select these OAuth scopes:

- **Manage user data via APIs (api)** - Provides access to user data
- **Perform requests at any time (refresh_token, offline_access)** - Allows obtaining OAuth access tokens
- **Access the Salesforce API Platform (sfap_api)** - Enables REST API platform access

#### Required OAuth Settings

Select these additional OAuth settings:

- **Enable Client Credentials Flow** - Permits the app to exchange client credentials for access tokens
- **Issue JSON Web Token (JWT)-based access tokens for named users** - Allows token issuance for named users

#### Policies Configuration

After creating the app, configure the Policies tab:

1. Navigate to the **Policies** tab of your External Client App and click **Edit**.
2. Select the **Enable Client Credentials Flow** checkbox.
3. Set a **Run As** user.
4. Select the **Issue JSON Web Token (JWT)-based access tokens** checkbox. By default, this token expires in 30 minutes.

### Step 2: Retrieve Key Values

JWT generation requires the domain, consumer key, and consumer secret, all sourced from the Salesforce Org where the merchant is configured.

**important:** The API token must come from the same Salesforce Org as the merchant. Tokens from a different Org fail authentication.

1. Log into the Organization or Sandbox Organization where the merchant was created.
2. From Setup, in the Quick Find box, enter "External Client Apps", and then select **External Client Apps Manager**.
3. Select the merchant's app, and click the **Settings** tab.
4. Expand the **OAuth Settings** section.
5. Click the **Consumer Key** and **Secret** button, and copy the key and secret. Save these values in a secure location.
6. From Setup, in the Quick Find box, enter "My Domain", and then select **My Domain**.
7. Copy the value shown in the Current My Domain URL field. Save this value in a secure location.

![mceclip0.png](https://developer.salesforce.com/docs/media/retail-cloud/mceclip0a.png)

### Step 3: Request JWT

Request a JWT from Salesforce. Use this example POST request as a starting point. Replace the domain, client ID, and client Secret with the values you copied from Step 1.

**Sample Token Request**

```bash
curl -X POST https://{my_domain}/services/oauth2/token -d "grant_type=client_credentials&client_id={consumer_key}&client_secret={consumer_secret}"
```

**Sample Response**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlNBTVBMRSBKV1QgRk9SIERFTU8gUFVSUE9TRVMiLCJpYXQiOjE1MTYyMzkwMjJ9.XYwlhE_q0-yVwswgaXuOx2nbXRFpEbagcScXnjWt2yo",
  "signature": "uSs/SAlD/i+pL93EdLVUUY4F8uqfHHtteFii2E3zkhc=",
  "token_format": "jwt",
  "scope": "sfap_api einstein_gpt_api api",
  "instance_url": "https://sample-company.my.salesforce.com",
  "id": "https://login.pc-rnd.salesforce.com/id/XYZ/ABC",
  "token_type": "Bearer",
  "issued_at": "1713195676742",
  "api_instance_url": "https://api.salesforce.com"
}
```

Extract the access token value from the response. This token is used for the Authorization header in the API requests.

**Sample Authorization Header**

```json
Authorization: Bearer {access_token}
```

### Step 4: Make a Request

API requests require the headers in this list. The x-locale and x-region headers are merchant-specific, not Org-specific. A single Org (or Sandbox Org) can contain multiple merchants. These headers help route the request to the correct merchant within the Org.

- x-salesforce-region
- Content-Type
- x-locale
- x-region
- Authorization

**important:** Make sure that Content-Type is set to `application/json` in all requests.

#### Environment-Specific API Endpoints

The base URL and x-salesforce-region header value depend on the merchant's environment. Use the correct values for successful API requests. Make sure that the region and locale values match the region and locale for the merchant.

| **Environment** | **Production Endpoint (Non-Sandbox)**                            | **Sandbox Endpoint**                                                     | **Required x-salesforce-region Value**                        |
| --------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------- |
| Production      | https://api.salesforce.com/commerce/retailcloud/v1-alpha.1       | https://api.salesforce.com/commerce/retailcloud/v1-alpha.1/sandbox       | US: us-east-2<br/>EU/EMEA: eu-north-1<br/>APAC: ap-southeast-2 |
| Staging         | https://stage.api.salesforce.com/commerce/retailcloud/v1-alpha.1 | https://stage.api.salesforce.com/commerce/retailcloud/v1-alpha.1/sandbox | us-east-2                                                     |
| Test            | https://test.api.salesforce.com/commerce/retailcloud/v1-alpha.1  | https://test.api.salesforce.com/commerce/retailcloud/v1-alpha.1/sandbox  | us-west-2                                                     |
| Dev             | https://dev.api.salesforce.com/commerce/retailcloud/v1-alpha.1   | https://dev.api.salesforce.com/commerce/retailcloud/v1-alpha.1/sandbox   | us-west-2                                                     |

In Production, use the `x-salesforce-region` value that matches the region where the merchant is hosted (US, EU/EMEA, or APAC).

**Example Request**

This example targets a Production Sandbox environment.

```bash
curl --location 'https://api.salesforce.com/commerce/retailcloud/v1-alpha.1/sandbox/merchant/v2/users' \
--header 'x-salesforce-region: us-east-1' \
--header 'Content-Type: application/json' \
--header 'x-locale: en_US' \
--header 'x-region: US' \
--header 'Authorization: Bearer <NEW_TOKEN_GENERATED_FROM_CORRECT_ORG>'
```
