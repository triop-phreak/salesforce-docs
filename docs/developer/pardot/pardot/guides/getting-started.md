---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef60b7288cd5a0c5fee77447eb46292eb9acbf48d06c5282593b78af5dc39452
title: Account Engagement API Quick Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/getting-started.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/getting-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 700d7ccb654ab06b0424dade58e015bc9aa3bbfbcd06e858e09472ebae6e213d
products:
  - Marketing Cloud Account Engagement
---
# Account Engagement API Quick Start

This tutorial walks you through a few real-life tasks so you can start automating and extending Account Engagement. In this guide, we implement authentication by using an OAuth2.0 flow, and then make some example calls and complete a basic task.

Before you begin, make sure that you have:

- A Salesforce admin to create an external client app and gather information.
- A Salesforce user with single sign-on (SSO) enabled for Account Engagement.
- A configured Account Engagement business unit.
- Selected which OAuth flow works best for your case. This tutorial uses the Web Server OAuth flow.

This tutorial requires knowledge of external client apps and authentication. If you aren't familiar with these topics, review the concepts in [External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) first.

After you familiarize yourself with the basics, come back to this tutorial.

**warning:** The calls you make during this tutorial have the potential to impact both your Salesforce and Account Engagement settings and data. If you’re just testing the API, make sure that you’re using a sandbox account. If you’re using this tutorial to set up your production account, use caution.

## Authentication

To authenticate Account Engagement API requests, you must use an SSO-enabled Salesforce user who has Account Engagement access and an OAuth flow with an external client app.

### Step 1: Create the External Client App in Salesforce

The first step in authentication is creating an external client app. An external client app is a framework that enables an external app to integrate with Salesforce by using APIs and standard protocols like OAuth. External client apps use these protocols to authenticate, authorize, and provide SSO for external apps. To put it simply, an external client app represents an integration. See [External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&type=5).

To set up an external client app, have a Salesforce admin follow these steps:

1. From Salesforce Setup, in the Quick Find box, enter **External Client Apps**, and then select **External Client Manager**.
2. Click **New External Client App**.
3. Configure the external client app.
  1. Name the external client app.
  2. Add the email address for the admin who manages Agentforce.
  3. From the Distribution State picklist, select **Local**.
  4. In the API section, select **Enable OAuth Settings**.
  5. Enter a callback URL. The callback URL is used to redirect users after authentication in browser-based flows. This example uses `https://my.example.com/myapp`. If you use a browser-based flow, such as Web Server Flow or User Agent Flow, the URL must match the URL you pass as a callback to OAuth endpoints. If you aren’t using a browser-based flow, the URL isn’t used.
  6. To give the app access to Account Engagement, under **Selected OAuth Scopes**, add **Manage Pardot services**. For more complex scenarios, such as using refresh tokens, select other scopes as well.
4. Click **Create**.

**note:** The external client app requires up to 15 minutes before it's available for authentication.

### Step 2: Gather Important Information

Now that you have an external client app, gather some important information you need handy to finish setting up authentication.

The primary details are:

- External Client App Consumer Key: a unique identifier for your external client app.
- External Client App Consumer Secret: a password for the external client app.
- Business Unit IDs: Because a Salesforce org can have multiple business units, the ID routes the API request to the correct business unit. You need the ID even if you have only one business unit.
- Salesforce User: A Salesforce user with SSO enabled for Account Engagement.

Because all of this information is sensitive, carefully consider how to share these details with other team members securely.

#### Find the Consumer Key and Secret

1. From Salesforce Setup, in the Quick Find box, enter **External Client**, and then select **External Client Manager**.
2. Go to your external client app and select **Settings**.
3. In the OAuth settings, click **Consumer Key and Secret**.
4. Copy your consumer key.
5. Reveal and copy your consumer secret.

#### Find the Account Engagement Business Unit IDs

1. From Marketing Setup, in the Quick Find box, enter **Pardot**, and then select **Pardot Account Setup**.
2. Copy the business unit ID for the Account Engagement instance you want to use.

#### Choose the Integration User

For the integration user, we recommend that you create a unique user for each specific app integration. The user must be SSO-enabled and have access to Account Engagement.

### Step 3: Implement OAuth Flow

Salesforce has several OAuth flows to meet your unique security and integration needs. In this tutorial, we use the [Web Server OAuth flow](https://help.salesforce.com/articleView?id=sf.remoteaccess_oauth_web_server_flow.htm). This flow is ideal for when you don’t want to store the end user’s credentials in your system. To learn more about your options and how to choose the best OAuth flow for your integration, check out [Salesforce OAuth Help Documentation](https://help.salesforce.com/articleView?id=sf.remoteaccess_authenticate.htm).

1.  Have your integration direct the user to Salesforce’s OAuth authorization endpoint:

    `https://login.salesforce.com/services/oauth2/authorize?response_type=code&client_id=CLIENT_ID&redirect_uri=https://my.example.com/myapp`

    - Replace `CLIENT_ID` with your external client app consumer key.
    - Replace `https://my.example.com/myapp` with your redirect URI.

2.  If the user doesn’t have an active session, they’re prompted to log into Salesforce.
3.  The user grants the app permission.
4.  After the user has logged in and allowed the app, Salesforce redirects you back to the `redirect_uri` passed in to the `authorize` endpoint:`https://my.example.com/myapp?code=<CODE>`
5.  Your server-side code exchanges this code for an access token by making a POST request to the Salesforce OAuth token endpoint:

```
    POST /services/oauth2/token HTTP/1.1
    Host: login.salesforce.com
    Content-type: application/x-www-form-urlencoded

    grant_type=authorization_code&
    code=<CODE>&
    client_id=<CLIENT_ID>&
    client_secret=<CONSUMER_SECRET>&
    redirect_uri=https://my.example.com/myapp
```

6.  After Salesforce validates the external client app credentials and authorization code, the endpoint responds with an access token:

```json
{
  "Access_token": "<ACCESS TOKEN>",
  "signature": "<SIGNATURE>",
  "instance_url": "https://MyDomainName.my.salesforce.com",
  "id": "https://login.salesforce.com/id/00000000000/0000000000",
  "token_type": "Bearer",
  "issued_at": "1558553873237"
}
```

The access token can be used to make calls to the Account Engagement API. The code was exchanged for the access token on the server side and not from the user’s browser. Because of how the code was exchanged, there’s no opportunity for malicious JavaScript to steal the access token.

After you’ve implemented authorization, you can start working with the Account Engagement API.

## Working with the API

With the Account Engagement API, your app can access current data within Account Engagement. Through the API, you can perform several common operations on Account Engagement objects including:

- `create`: Creates an instance of the object with the specified parameters.
- `read`: Retrieves information about the specified object.
- `query`: Retrieves objects that match the specified criteria.
- `update`: Updates elements of an existing object.
- `upsert`: Updates elements of an existing object if it exists. If the object doesn’t exist, one is created using the supplied parameters.

Developers must authenticate using a Salesforce OAuth endpoint or the Account Engagement API login endpoint before issuing Account Engagement API requests. Refer to the Authentication section for details about this procedure.

Keep in mind a few considerations when you perform requests. For update requests, only the fields specified in the request are updated. All others are left unchanged. If a required field is cleared during an update, the request is declined.

### Request Format

All requests to the API must:

- Use either HTTP GET or POST. Version 5 also supports PUT and DELETE requests.
- Pass the access token in an HTTP Authorization header.
- Pass the Account Engagement Business Unit ID in an HTTP Pardot-Business-Unit-Id header.
- Use the correct URL for your Account Engagement environment.

### Our First GET Request

In this example, we want to get a list of all custom fields in a business unit.

Before you begin, make sure you’ve authenticated and have a valid access token. For simplicity in this example, these calls are written in HTTP.

```
GET /api/customField/version/4/do/query?format=json HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <ACCESS TOKEN>
Pardot-Business-Unit-Id: <BUSINESS UNIT ID>
```

#### Breaking Down the Request

Let’s break down the call and identify its parts, starting with the uniform resource identifier (URI).
`GET https://<ENVIRONMENT_URL>/api/<OBJECT>/version/<API_VERSION>/do/<OPERATION>?format=<FORMAT>`

- **Environment URL**: In the example, we use pi.pardot.com, but you use the URL that matches your environment type. Demos, developer orgs, and sandbox environments are hosted on the domain pi.demo.pardot.com. Training and production environments are hosted on the domain pi.pardot.com.
- **Object**: The object we’re requesting data for. In our example, we’re querying the CustomField object.
- **API version**: The version of the API you’re using. Here, we use v4.
- **Operation**: The operation you’re performing. Here, we use `query`.
- **Format**: The output format, either XML or JSON. Here, we use `json`.

Now that we’ve explained the URI, let’s examine the header lines in the call.

- `Authorization: Bearer <ACCESS TOKEN>` lets Account Engagement know that you’ve authenticated and have permission to access data.
- `Pardot-Business-Unit-Id: <BUSINESS UNIT ID>` lets Account Engagement know which business unit you want data from.
- `Host`: The URL for your Account Engagement environment.

#### Breaking Down the Response

The call returns the business unit’s custom fields and their metadata.

```json
{
  "@attributes": {
    "version": 1,
    "stat": "ok"
  },
  "result": {
    "customField": [
      {
        "id": 14141,
        "is_use_values": false,
        "crm_id": null,
        "is_record_multiple_responses": false,
        "field_id": "Attended_Event",
        "type_id": 1,
        "updated_at": "2020-08-04 05:45:36",
        "is_analytics_synced": false,
        "type": "Text",
        "created_at": "2020-08-04 05:45:36",
        "name": "Attended Event?"
      },
      {
        "id": 14143,
        "is_use_values": false,
        "crm_id": null,
        "is_record_multiple_responses": false,
        "field_id": "Birthday",
        "type_id": 12,
        "is_analytics_synced": false,
        "updated_at": "2020-08-04 05:45:56",
        "created_at": "2020-08-04 05:45:56",
        "name": "Birthday",
        "type": "Date"
      }
    ],
    "total_results": 2
  }
}
```

Learn more about each object’s fields in the [Object Field Reference documentation](https://developer.salesforce.com/docs/marketing/pardot/guide/object-field-reference.md).

### Our First POST Request

**warning:** If you’re following along with your Account Engagement instance, this next example creates a list in your account. Either use a sandbox account or customize the example to fit your needs.

In this example, we create a list for a spring nurturing campaign.

Before you begin, make sure you’ve authenticated and have a valid access token.

```
POST /api/list/version/4/do/create?format=json HTTP/1.1
Host: pi.pardot.com
Content-Type: application/x-www-form-urlencoded
Authorization: Bearer <ACCESS TOKEN>
Pardot-Business-Unit-Id: <BUSINESS UNIT ID>

name=Spring Leads Nurture&title=Spring Leads title&description=A list to nurture spring leads
```

#### Breaking Down the Request

We went over the URI and the authorization and business unit headers in the GET example. Let’s cover the other components:

- `Content-Type: application/x-www-form-urlencoded`: Tells the server what kind of data is included in the request.
- `name=Spring Leads Nurture`: Sets the internal name of the list to "Spring Leads Nurture."
- `title=Spring Leads`: Titles the list "Spring Leads."
- `description=A list to nurture spring leads`: Adds a text description to the list.

#### Breaking Down the Response

When we send this request to the server, Account Engagement responds by creating a list with the criteria that we specified. The response looks like this:

```json
{
  "@attributes": {
    "stat": "ok",
    "version": 1
  },
  "list": {
    "id": 1000,
    "name": "Spring Leads Nurture",
    "is_public": false,
    "is_dynamic": false,
    "title": "Spring Leads",
    "description": "A list to nurture spring leads ",
    "is_crm_visible": false,
    "created_at": "2021-02-12 08:09:10",
    "updated_at": "2021-02-12 08:09:10"
  }
}
```

### Going Further

Let’s take the example a step further and add a prospect to our new list. Remember that completing this task changes data in Account Engagement, so proceed with caution.

Before you begin, make sure you’ve authorized and have a valid access token. For simplicity in this example, we make these calls in our command-line interface using cURL.

First, copy the list ID for the list you want to add a prospect to. Then, find the IDs for the prospect you want to add to the list. You can use `query` on the Prospect object to get ID.

- List ID: 1000
- Prospect ID: XXXXX

```
POST /api/prospect/version/4/do/update/id/XXXXX?format=json HTTP/1.1
Host: pi.pardot.com
Content-Type: application/x-www-form-urlencoded
Authorization: Bearer <ACCESS TOKEN>
Pardot-Business-Unit-Id: <BUSINESS UNIT ID>

list_<ID>=1000
```

Notice that the URI includes the prospect’s ID: XXXXX. When we send this request, Account Engagement adds that prospect to the list with the ID 1000.

## What’s Next

It can be helpful to talk to other developers about the problems you’re working on. Connect with like-minded Account Engagement developers by joining a [Trailblazer Community Group](https://trailblazercommunitygroups.com/) near you.

## See Also

- _Salesforce Help_: [External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm)
- _Salesforce Help_: [Authorize Apps with OAuth](https://help.salesforce.com/articleView?id=sf.remoteaccess_authenticate.htm)
