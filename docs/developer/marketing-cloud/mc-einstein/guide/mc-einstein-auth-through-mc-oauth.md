---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ebde81562caa72e0209615dcc092118b5040767ca83dbe68c5467a6870b5540
title: Authentication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-einstein/guide/mc-einstein-auth-through-mc-oauth.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-einstein/guide/mc-einstein-auth-through-mc-oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fba351f7f96cc08ca53a5ccb289ac321577a5ec07f8a6826575713b4930e483e
products:
  - Marketing Cloud Engagement
---
# Authentication

To make an authenticated call to a Marketing Cloud Engagement Einstein service, obtain an OAuth access token. For server-to-server API integrations, review [Access Token for Server-to-Server Integrations](https://developer.salesforce.com/docs/marketing/mce/guide/mc-app-development/access-token-s2s.md). For web or public app integrations, review [Access Token for Web and Public App Integrations](https://developer.salesforce.com/docs/marketing/mce/guide/mc-app-development/access-token-app.md).

After you get an access token, use it make your request. You'll need your account’s [tenant-specific subdomain](https://developer.salesforce.com/docs/marketing/mce/guide/mc-apis/your-subdomain-tenant-specific-endpoints.md).

## URL Host Parameters

| Name   | Type   | Description                                                                                                                   |
| ------ | ------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Region | string | Required. A region identifier that matches the region of your Marketing Cloud Engagement account. Possible values are: us, eu |

## Request Header Parameters

| Name          | Type   | Description                                                                                                                |
| ------------- | ------ | -------------------------------------------------------------------------------------------------------------------------- |
| Authorization | string | Required. A string that starts with `SFMC`, followed by your access token. Ensure there is a space between the two values. |
| X-API-TSE     | string | Required. Your tenant-specific subdomain.                                                                                  |

## Example Request

```
HOST: "https://api.YOUR_REGION.sfmc-einstein.com"

POST "/ecs/v1/api/asset/edit"

HEADERS:
{
  "Authorization" : "SFMC YOUR_ACCESS_TOKEN",
  "X-API-TSE" : "YOUR_SUBDOMAIN",
  "Content-Type" : "application/json"
}
```
