---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be2beac1c22620a463613ea260d11061d617e2f33d016f54b8cb2bcd379434c4
title: Authentication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/authentication.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0460d25abfab6b7238e64366d279484275bc1f7dc29288644439c584af62fcf4
products:
  - Marketing Cloud Account Engagement
---
# Authentication

Prerequisites:

1. You must have [Salesforce OAuth set up](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_oauth_and_connected_apps.htm) in the org. To set up a connected app for OAuth, the "pardot_api" scope must be one of the selected OAuth scopes. Otherwise, OAuth flows other than username/password flow can't be used with the Account Engagement API. Check out this video for an example of how to implement OAuth.


1. You must have the Account Engagement Business Unit ID that you want to authenticate with. To find the Account Engagement Business Unit ID, use Setup in Salesforce. From Setup, enter "Business Unit Setup" in the Quick Find box. Your Account Engagement Business Unit ID begins with "0Uv" and is 18 characters long. If you can’t access the Business Unit Setup information, ask your Salesforce Administrator to provide you with the Account Engagement Business Unit ID.

2. Authenticate with a user that is SSO enabled. An SSO-enabled user is one who can log in to pi.pardot.com using "Log In with Salesforce" or who can access Account Engagement using the Account Engagement Lightning App.

## Oauth Authentication Domain by Account Type

| **Account Type**                 | **Salesforce Domain**  | **Account Engagement Domain** |
| -------------------------------- | ---------------------- | ----------------------------- |
| Production Account               | `login.salesforce.com` | `pi.pardot.com`               |
| Account Engagement Developer Org | `login.salesforce.com` | `pi.demo.pardot.com`          |
| Sandbox                          | `test.salesforce.com`  | `pi.demo.pardot.com`          |

### OAuth 2.0 Flows

There are numerous OAuth 2.0 Flow types supported. The [Web Server Flow](https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_web_server_flow.htm&type=5) is the most commonly used. For a list of all flows, see the [OAuth 2.0 Flows](https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_flows.htm&type=5) Help page. Read the descriptions of the flows to choose the best one for your case.



## Using Access Token with Account Engagement

After you get the access token, you must pass it and the Account Engagement Business Unit ID using the `Authorization` and `Pardot-Business-Unit-Id` headers.

### Sample Request

Request must be made using HTTPS.

```bash
POST /api/<object>/version/<version>/do/<op> HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access_token>
Pardot-Business-Unit-Id: <business_unit_id>
```

### Request Parameters

| **Parameter**      | **Required** | **Description**                                      |
| ------------------ | ------------ | ---------------------------------------------------- |
| `access_token`     | X            | Access token obtained from Salesforce OAuth Endpoint |
| `business_unit_id` | X            | Account Engagement Business Unit ID                  |

If a valid access token is provided with a valid business unit ID, the Account Engagement endpoint works as expected.

Note: The Account Engagement API doesn’t enforce IP address restrictions that are configured using the Salesforce option "Enforce login IP ranges on every request".
