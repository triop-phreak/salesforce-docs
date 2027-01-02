---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16ded89058edec1d89397fd2543f5b9dc5e405f390e937f8eeef91c948a114fd
title: LoginResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-login-loginresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-login-loginresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ea8a3981b1b315c5e36ec413fb432dbc7e929fe679189d068702d2731c7d67c
products:
  - Salesforce Platform
---

# LoginResult

The [`login()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-login.md) call returns a `LoginResult` object, which has the following properties:

| Name                | Type              | Description                                                                                                                                                                                                                                                                         |
| ------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadataServerUrl` | string            | URL of the endpoint that will process subsequent metadata API calls. Your client application needs to set the endpoint.                                                                                                                                                             |
| `passwordExpired`   | boolean           | Indicates whether the password used during the login attempt is expired (`true`) or not (`false`). If the password has expired, then the API returns a valid `sessionId`, but the only allowable operation is the [`setPassword()`](https://developer.salesforce.com/docs/platform/api/utils/sforce-api-calls-setpassword.md) call. |
| `serverUrl`         | string            | URL of the endpoint that will process subsequent API calls. Your client application needs to set the endpoint.                                                                                                                                                                      |
| `sessionId`         | string            | Unique ID associated with this session. Your client application needs to set this value in the session header.                                                                                                                                                                      |
| `userId`            | ID                | ID of the user associated with the specified username and password.                                                                                                                                                                                                                 |
| `userInfo`          | getUserInfoResult | User information fields. For a list of these fields, see [getUserInfoResult](https://developer.salesforce.com/docs/platform/api/utils/sforce-api-calls-getuserinfo-getuserinforesult.md).                                                                                                                                           |
