---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6008e8ace07452ec7e8c8ae9c4daee728256964f26e299e093545144c3caa29
title: Create an SSO External Client App with Connect API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-connect-sso-eca.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-connect-sso-eca.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a7b08eb5fb2ac6147e16b1f17f95d5d2094230c1b9761685f9d41a4a6ce93e9
products:
  - Service Cloud Voice
---

# Create an SSO External Client App with Connect API

Use this Connect API to create a replacement SSO External Client App (ECA) in a sandbox org during a Salesforce Voice sandbox refresh.

This API is available only in sandbox orgs, in API version 68.0 and later. Use this procedure only if your contact center uses an ECA for single sign-on.

Before you begin, get the contact center API name, Amazon Connect instance alias, and AWS account ID from the CallCenter metadata you saved before the refresh.

## URI

`https://{MyDomain}.my.salesforce.com/services/data/v68.0/connect/voice/scv-external-client-app`

## HTTP Method

POST

## Request Fields

|Field|Type|Description|Required|
|-----|----|-----------|--------|
|`contactCenterApiName`|string|API name of the contact center. Obtain it from the CallCenter metadata. Maximum 20 characters, must begin with a letter, alphanumeric only, and can't begin with the reserved prefixes `aws` or `ssm`.|Yes|
|`connectInstanceAlias`|string|Alias of the Amazon Connect instance. Must match the Amazon Connect instance alias. Obtain it from the CallCenter metadata.|Yes|
|`awsAccountId`|string|Twelve-digit AWS account ID. Must contain exactly 12 digits. Obtain it from the CallCenter metadata.|Yes|

## Example

Request:

```javascript
POST /services/data/v68.0/connect/voice/scv-external-client-app
{
  "contactCenterApiName": "MyCC",
  "connectInstanceAlias": "my-connect-instance",
  "awsAccountId": "123456789012"
}
```

Response:

```javascript
{
  "appId": "0oa1234567890abcdef",
  "identityUrl": "https://login.salesforce.com/idp/login?app=0oa1234567890abcdef"
}
```

**note:** The API creates only the SSO External Client App. It doesn't create the REST API OAuth External Client App, and `appId` doesn't map to `reqRestApiConnectedAppId`. Create the REST API OAuth External Client App separately, as described in [Refresh a Sandbox](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-sandbox-refresh.md).

Copy the returned values into the CallCenter metadata you saved before the refresh:

-   Replace the value of `reqConnectedAppId` with the returned `appId`.
-   Replace the value of `reqIdentityUrl` with the returned `identityUrl`.

## Errors

|HTTP status|Error code|Suggested action|
|-----------|----------|----------------|
|400|`INVALID_INPUT`|Verify that all three fields are present and meet their format requirements.|
|412|`INVALID_OPERATION`|Enable Identity Provider in the sandbox and retry.|
|503|`API_CURRENTLY_DISABLED`|Retry later or contact Salesforce Support if the issue persists.|
|500|`INTERNAL_SERVER_ERROR`|Retry the request. If the issue persists, contact Salesforce Support.|

