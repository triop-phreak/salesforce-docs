---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 744cb484d9c707b4ee5db2954881432e5c33b30a766de31ca539e1fa322c004b
title: Principals API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/additional-apis/principals-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/principals-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8aaece6c35fca4821c3b57ab531698508f5f483e2e880868fc350a01c92503a1
products:
  - Salesforce Personalization
---
# Principals API

Principals are users with access to the Marketing Cloud Personalization platform. The Personalization Principals API enables you to retrieve a full list of your Principals, which can help you adhere to various governance, risk, and compliance (GRC) guidelines.

## Method and Endpoint

`GET` `/api/principals`

## Request URL

`https://<accountName>.<instance>.evergage.com/api/principals`

### URL Parameters

| URL Parameter | Required? | Description                                                                                                                                                                                                                                            |
| ------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `accountName` | Yes       | The Personalization account name. You can find the `accountName` by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the account name is `demo`.        |
| `instance`    | Yes       | The Personalization instance identifier. You can find this value by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the instance identifier is `us-1`. |

## Response Content Type

- `application/json`

## Authorization

`Authorization: Basic <base64-encoded-API-token>`

The Principals API uses API tokens to authenticate requests. Your API token must be a strict Base64 encoding of your API Key ID and its API Secret Key, separated by a colon. You can use an existing API token if it has the required permissions. Alternatively, you can ask an account administrator to generate a new one from the Personalization UI. For more information on API tokens, see [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens.htm) on Salesforce Help.

Alternatively, if you use [cURL](https://curl.se/docs/manpage.html) to interact with the API, you can send your API Key ID and its API Key Secret using the `-u "apiKeyId:apiKeySecret"` command-line option. cURL automatically converts the `apiKeyId:apiKeySecret` pair into a Base64-encoded string and adds `Authorization: Basic <base64-encoded-API-token>` to the request header.

## Request Example

The following is an example API request sent using cURL.

```bash
curl -X GET \
     -H 'Content-Type: application/json' \
     -u "apiKeyId:apiKeySecret" \
     "https://<accountName>.<instance>.evergage.com/api/principals"
```

## Response Example

The following is an example of a response to a valid `GET` request made to the Principals API endpoint.

```json
[
  {
    "created": 1631213493797,
    "createdBy": null,
    "updated": 1631213493797,
    "updatedBy": null,
    "principalId": "username1324952157-apptegic.com",
    "accountId": "localtest",
    "type": "USER",
    "description": "Description-1324952157",
    "firstName": "FirstName-1324952157",
    "lastName": "LastName-1324952157",
    "email": "1324952157@example.com",
    "avatarImageUrl": null,
    "twoFactorAuthEnabled": false,
    "dswbAccessEnabled": false,
    "supportTeamMember": false,
    "sftpDataset": null,
    "enabled": true,
    "groups": [],
    "grantedAuthorities": [],
    "roles": [],
    "ipWhitelist": [],
    "requirePasswordChangeOnNextLogin": false,
    "lastLoginDate": 1631213493898,
    "lastLoginIP": "0.0.0.1",
    "id": "username1324952157-apptegic.com",
    "principalAndTenantId": "username1324952157-apptegic.com:localtest"
  },
  {
    "created": 1631213493798,
    "createdBy": null,
    "updated": 1631213493798,
    "updatedBy": null,
    "principalId": "username1324952158-apptegic.com",
    "accountId": "localtest",
    "type": "USER",
    "description": "Description-1324952158",
    "firstName": "FirstName-1324952158",
    "lastName": "LastName-1324952158",
    "email": "1324952158@example.com",
    "avatarImageUrl": null,
    "twoFactorAuthEnabled": false,
    "dswbAccessEnabled": false,
    "supportTeamMember": false,
    "sftpDataset": null,
    "enabled": true,
    "groups": [],
    "grantedAuthorities": [],
    "roles": [],
    "ipWhitelist": [],
    "requirePasswordChangeOnNextLogin": false,
    "lastLoginDate": 1631213493899,
    "lastLoginIP": "0.0.0.1",
    "id": "username1324952158-apptegic.com",
    "principalAndTenantId": "username1324952158-apptegic.com:localtest"
  }
]
```

## See Also

- _Salesforce Help_: [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens.htm)
