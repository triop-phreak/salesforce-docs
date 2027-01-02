---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b5c954061c019f236c13543f08cb1fadb8c20efde5090c5e8718b76847fde53
title: Get Started with Ingestion API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-get-started.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a701a9baaf1579c37ee187a9a6cf9ffa26a5660914f7c3d2c45c77b10ae70f0c
products:
  - Data 360
---
# Get Started with Ingestion API

Before using Ingestion API in Data 360, complete the prerequisites, set up authentication, and know the limits that apply to bulk ingestion and streaming ingestion.

## Prerequisites

- Set up an [Ingestion API connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ingestion-api.html) to define the endpoints and payload to ingest data.
- Create an Ingestion API data stream to configure ingestion jobs and expose the API for external consumption.
- Contact your admin to configure endpoint details.

## Authentication

Set up a connected app to authenticate and request access to Data 360 Ingestion API. The connected app enables standard OAuth protocols for authentication and authorization. Follow the instructions in [_Salesforce Help_ Create a Connected App](https://help.salesforce.com/articleView?id=connected_app_create.htm&type=5), and configure the app as needed. In your connected app, make sure **Enable OAuth Settings** and necessary OAuth scopes are selected. The possible scopes are:

- Access and manage your Data 360 Ingestion API data (cdp_ingest_api).
- Access and manage your data (api).
- Perform requests on your behalf at any time (refresh_token, offline_access).

**important:** Your org must have Data 360 licenses. Assign users the appropriate roles to access objects. Refer to [User Roles and Permission Sets in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) before setting up the connected app.

**Acquire a Salesforce Access Token**

Send a request to acquire the Salesforce access token. Here’s a sample request.

```nolang

POST https://login.salesforce.com/services/oauth2/token
Content-Type:application/x-www-form-urlencoded
grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer &assertion={jwt_assertion}

```

**note:** Refer to [OAuth 2.0 JWT Bearer Flow for Server-to-Server Integration](https://help.salesforce.com/articleView?id=remoteaccess_oauth_jwt_flow.htm) for creating a JWT assertion.

**Response Format**

This example shows a response from Salesforce.

```nolang
{
"access_token":"{access_token}",
"scope":"cdp_query_api cdp_ingest_api api",
"instance_url":"https://mycompany.my.salesforce.com/services/a360/token",
"id":"https://login.test1.pc-rnd.salesforce.com/id/00DSB00000Mjbpy2AB/005SB00000HenY6YAJ",
"token_type":"Bearer"
}
```

**Exchanging Salesforce Access Token for Data 360 Access Token**

Now that you've acquired the Salesforce access token, use it to get the Data 360 access token to invoke the Ingestion API.

This example shows a request for Data 360 access token. From the response received while acquiring the Salesforce access token, use the instance_url for POST and use the access_token for the subject_token.

```nolang

POST https://mycompany.my.salesforce.com/services/a360/token
Content-Type: application/x-www-form-urlencoded
grant_type=urn:salesforce:grant-type:external:cdp
&subject_token={salesforce_access_token}
&subject_token_type=urn:ietf:params:oauth:token-type:access_token

```

This example shows a sample response.

```nolang
{
"access_token":"{data_360_access_token}",
"instance_url":"gnrdmpldh1zggzrtm74t8zrzg6.pc-rnd.c360a.salesforce.com",
"token_type":"Bearer",
"issued_token_type":"urn:ietf:params:oauth:token-type:jwt", "expires_in":7196
}
```

The instance url in the response is the [tenant specific endpoint](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-tenant-specific-endpoint.html) in the Data 360 ingestion api connector detail page. You can control the JWT “expires_in” time by setting the timeout value for the connected app. See [Manage Session Policies for a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_manage_session_policies.htm&type=5).

## Bulk Ingestion Limits

| Item                                                      | Description                                                                                                                                                 |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| API usage limits                                          | After each request, your app must check the response code. The `HTTP 429 Too Many Requests` status code indicates that the app must reduce its request frequency. |
| Bulk Job Retention Time                                   | Any open bulk jobs with the status of Open or UploadComplete that are older than 7 days, are deleted from the ingestion queue.                              |
| Maximum Number of Files per Job                           | You can upload one file at a time per bulk job. A job can have a maximum of 100 files.                                                                      |
| Maximum Payload size                                      | CSV files uploaded via Bulk API have a maximum size of 150 MB.                                                                                              |
| Number of Requests or Jobs Allowed per Hour               | 20                                                                                                                                                          |
| Number of Concurrent Requests or Jobs Allowed at One Time | 5                                                                                                                                                           |

## Streaming Ingestion Limits

| Item                                                                          | Description                                                                                                                                                  |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| API usage limits                                                              | After each request, your app must check the response code. The `HTTP 429 Too Many Requests` status code indicates the app must reduce its request frequency. |
| Expected Latency                                                              | Data is processed asynchronously approximately every 3 minutes.                                                                                              |
| Maximum Payload Size Per Request                                              | JSON data uploaded via Streaming API have a maximum body size of 200 KB per request                                                                          |
| Maximum Number of Records that can be Deleted                                 | You can delete a maximum of 200 records via Streaming API.                                                                                                   |
| Total Number of Requests per Second Across All Ingestion API Object Endpoints | 250 requests                                                                                                                                                 |

**note:** Ingestion API uses eventual consistency. After bulk or streaming data is ingested, allow a minimum of 30 seconds for internal caches to refresh before the data becomes available to query in Data 360.

## Status Codes and Error Responses

| HTTP Response Code        | Description                                                                                                                   |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 200 OK                    | Request succeeded.                                                                                                            |
| 201 Created               | Indicates that the resource was successfully created.                                                                         |
| 202 Accepted              | The request was accepted and the data will be processed asynchronously.                                                       |
| 204 No Content            | Job was successfully deleted.                                                                                                 |
| 400 Bad Request           | Server can’t process the request due to client error. Possible causes are a malformed request syntax or invalid request body. |
| 401 Unauthorized          | Authentication failed because the JWT is invalid or expired. Refresh the token.                                               |
| 404 Not Found             | Client error: the requested resource doesn’t exist.                                                                           |
| 409 Conflict              | Client error: unable to update the job state given its status.                                                                |
| 429 Too Many Requests     | The user has sent too many requests in a given amount of time. Implement a back-off policy to reduce the number of requests.  |
| 500 Internal Server Error | Internal server error. Retry the request.                                                                                     |

## Data Upload Limits

- For streaming: Small payloads (up to 200 KB per single request)
- For bulk: Large CSVs up to 150 MB

**note:** For guidance on overall limitations view [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5).

- [**Streaming Ingestion Walkthrough**](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-streaming-insert-example.md)

  Use this walkthrough to understand the steps for loading records using streaming ingestion.

- [**Bulk Ingestion Walkthrough**](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-bulk-insert-example.md)

  This walkthrough guides you through the steps for loading records using bulk ingestion.

**See Also**

- [_Data Cloud Developer Guide_: Quick Start](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-quick-start.html)
