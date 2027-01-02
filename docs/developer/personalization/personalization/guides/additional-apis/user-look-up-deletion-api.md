---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dda3fa990c8d4c1b185b166fdb3d5d5ee5e20aead27e9a4b03104935a81af3df
title: User Look-Up and Deletion API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/additional-apis/user-look-up-deletion-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/user-look-up-deletion-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 386041f74a374f4781c3024b3ba0f69eccef90b30648bb52b604b5d8a636ca85
products:
  - Salesforce Personalization
---
# User Look-Up and Deletion API

The Marketing Cloud Personalization User Look-Up & Deletion API enables you to retrieve and delete user data on-demand to comply with data privacy regulations such as GDPR and CCPA. In addition to using the [Personalization UI](https://help.salesforce.com/s/articleView?id=sf.mc_pers_segment_user_bulk_delete.htm), you can use this API to service _Right of Access_ or _Right to be Forgotten_ requests that you receive from customers.

This API enables you to look up users by either primary user ID or anonymous ID. You can also use this API to delete users by either primary user ID, anonymous ID, or any other known identity attribute. Personalization processes deletion requests as soon as the requests are received. For more information on the Personalization Identity System, see [User Identity Mapping](https://developer.salesforce.com/docs/marketing/personalization/web-integration/user-identity-mapping.md).

The User Look-Up & Deletion API uses API tokens to authenticate all data change requests. An Account Administrator can generate API tokens from the Personalization UI. For more information on API tokens, see [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens.htm&type=5) on Salesforce Help.

The following sections describe the various operations you can carry out using the API, and the associated endpoints.

---

## Export User by userId or anonId

Find and export a user in a Personalization dataset by `userId` (if named) or `anonId`.

### Method and Endpoint

- When using `userId`:

  `GET` `/api/dataset/{dataset}/user/{userId}`

- When using `anonId`:

  `GET` `/api/dataset/{dataset}/user/{anonId}`

### Request URL

- When using `userId`:

  ```bash
  https://<accountName>.<instance>.evergage.com/api/dataset/{dataset}/user/{userId}
  ```

- When using `anonId`:

  ```bash
  https://<accountName>.<instance>.evergage.com/api/dataset/{dataset}/user/{anonId}
  ```

### URL Parameters

| URL Parameter | Required?                                                              | Description                                                                                                                                                                                                                                            |
| ------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `accountName` | Yes                                                                    | The Personalization account name. You can find the `accountName` by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the account name is `demo`.        |
| `instance`    | Yes                                                                    | The Personalization instance identifier. You can find this value by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the instance identifier is `us-1`. |
| `dataset`     | Yes                                                                    | The name or identifier of the Personalization dataset you're looking up users from.                                                                                                                                                                    |
| `userId`      | Yes, if looking up named users.                                        | The user ID of the user you're looking up.                                                                                                                                                                                                             |
| `anonId`      | Yes, if looking up users with no known identity attribute or `userId`. | The anonymous ID of the user you're looking up.                                                                                                                                                                                                        |

### Response Content Type

`application/json`

### Response Example

```json
[
  {
    "name": "john.doe@example.com",
    "engagementScore": 0.012,
    "engagementPercentChange": 0.002,
    "firstActivity": 1358957180647,
    "lastActivity": 1359066698647,
    "totalActions": 0,
    "attributes": {},
    "accountName": "Acme, Inc.",
    "displayName": "John Doe",
    "segments": [],
    "location": {}
  }
]
```

## Remove a User from Personalization

Find and delete users from a Personalization dataset with user identifiers submitted via a CSV file. You can specify users to be deleted either by primary user IDs or any other single identity attribute. The CSV file you submit with the deletion request must specify the identity attribute to be used. If you don’t specify an identity attribute in the CSV file, the system assumes that the CSV file lists users by primary user IDs.

**important:** - A maximum of 30,000 users can be submitted for deletion per request.
- Deleting users via this API doesn’t opt out a user from future tracking. For more information on managing user consent and disabling tracking via the Personalization sitemap, refer to the [Consent Management](https://developer.salesforce.com/docs/marketing/personalization/web-integration.md) documentation.

### Method and Endpoint

`POST` `/api/dataset/{dataset}/users/delete`

### Request Content Type

`multipart/form-data`

### Request Example

The following code sample depicts an example CSV file that lists users to be looked up by the identity attribute `emailAddress` and deleted.

```bash
identityAttribute:emailAddress
tom@example.com
dick@example.com
harry@example.com
```

---

## Example - Deleting User Data with an API

The following section describes the steps to delete users, and their associated data with the Personalization API, along with example Bash and curl commands. You can modify and use these example commands to send in your own deletion requests via the User Look-Up & Deletion API.

1. Export your Personalization account name and instance identifier using Bash, as shown in the following example.

   ```bash
   export ACCOUNT='<accountName>.<instance>' # your account name and instance identifier
   ```

   **note:** You can find the values of `accountName` and `instance` by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the account name is `demo` and the instance identifier is `us-1.`

2. Export the `DATASET` your users belong to, as shown in the following example.

   ```bash
   export DATASET='dataset' # the name of your dataset
   ```

3. Export the API token to be used with the API request, as shown in the following example.

   ```bash
   export HTTP_BASIC_AUTH_STRING='<encoded-api-credential>' # Where <encoded-api-credential> is a strict Base64 encoding of your <api-key-id>:<api-secret-key>
   ```

   **note:** Your API token must be a strict Base64 encoding of your **API Key ID** and its **API Secret Key**. You can use an existing API token if it has the required permissions or generate a new one from the Personalization UI by navigating to **Security** > **API Tokens** > **Create Token**. For more information on API tokens, see [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens_create.htm) on Salesforce Help.

4. Export the CSV file to be submitted with your API request as a variable, as shown in the following example.

   ```bash
   export CSV_FILE='users.csv'
   ```

5. Write the identifiers of one or more users you'd like to delete to the CSV file, as shown in the following example.

   ```bash
   echo -e "name\ntom@example.com\ndick@example.com\nharry@example.com" > ${CSV_FILE}
   ```

6. Construct and send a curl request to delete users using the variables you declared in the previous steps, as shown in the following example.

   ```bash
   curl --form "file=@${CSV_FILE}" -H "Authorization: Basic ${HTTP_BASIC_AUTH_STRING}" "https://${ACCOUNT}.evergage.com/api/dataset/${DATASET}/users/delete"
   Deleted 3 users (3 requested)
   ```

7. Confirm whether your deletion request was processed by sending the same cURL request, as shown in the following example.

   ```bash
   curl --form "file=@${CSV_FILE}" -H "Authorization: Basic ${HTTP_BASIC_AUTH_STRING}" "https://${ACCOUNT}.evergage.com/api/dataset/${DATASET}/users/delete"
   Deleted 0 users (3 requested)
   ```

## See Also

- _Salesforce Help_: [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens.htm)
- _Salesforce Help_: [Bulk Delete Users](https://help.salesforce.com/s/articleView?id=sf.mc_pers_segment_user_bulk_delete.htm)
