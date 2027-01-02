---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba93acd4dd9e814828a10f60ad4962c5f3f86d7674759ac5b560fd3487291d0b
title: Audit Log API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/additional-apis/audit-log-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/audit-log-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05eeed213eaf1046e93265993585ba42dbfd0c118e9a1779a1a1c4d5e47f4c0f
products:
  - Salesforce Personalization
---
# Audit Log API

The Marketing Cloud Personalization Audit Log API enables you to programmatically retrieve access and activity logs from your Personalization instance. You can use the Audit Log API to retrieve logs for specific date ranges up to 50 days in the past. This API provides paginated responses with up to 2000 records per page. Each log record includes information about authentication, API token and user management, campaigns, templates, catalog configurations, segments, and other related events.

You can use these logs for security and investigation purposes, and to demonstrate compliance with laws, regulations, and policies. In addition, using a specified timeframe, the API enables you to export audit trail information into your internal systems for easy storage, search, and analysis.

## Method and Endpoint

`GET` `/api/audit/list`

## Request URL

`https://<accountName>.<instance>.evergage.com/api/audit/list`

### URL Parameters

| URL Parameter | Required? | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `accountName` | Yes       | The Personalization account name. You can find the `accountName` by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the account name is `demo`.                                                                                                                                                                                                                                                          |
| `instance`    | Yes       | The Personalization instance identifier. You can find this value by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the instance identifier is `us-1`.                                                                                                                                                                                                                                                   |
| `page`        | No        | The specific page of data to return from a paginated response. The `page` parameter is typically used in conjunction with the `pageSize` parameter to control the number of records returned per page. The default value is `1`. To iterate through an entire response, start by setting page to `1`, and continue making requests until you get zero results.                                                                                                                                           |
| `pageSize`    | No        | The number of records to be returned per page in a paginated response. The `pageSize` parameter is typically used in conjunction with the `page` parameter to navigate through a paginated response. The default value is `100`.                                                                                                                                                                                                                                                                         |
| `startDate`   | No        | The start date of the date range for the audit logs to be returned. If unspecified, the default value is seven days before the current date. The `startDate` must precede the `endDate` and be sent as a string represented in the ISO-8601 format, for example, `2023-03-01T22:00:00.000Z`.                                                                                                                                                                                                             |
| `endDate`     | No        | The end date of the audit log date range that you want to retrieve. If unspecified, the default value is the current date. The `endDate` value must follow the `startDate` value, and be sent as a string represented in the ISO-8601 format, for example,`2023-03-01T22:00:00.000Z`. **Note**: You can retrieve logs for a maximum range of 50 days. If the range specified exceeds 50 days, the platform automatically adjusts the range and outputs logs from 50 days before the specified `endDate`. |

## Response Content Type

- `application/json`

## Authorization

`Authorization: Basic <base64-encoded-API-token>`

The Audit Log API uses API tokens to authenticate requests. Your API token must be a strict Base64 encoding of your API Key ID and its API Secret Key, separated by a colon. For the API token to have access to the Audit Log API, you must enable the **Can access Audit logs** permission when creating or updating a token. For security purposes, we recommend using a dedicated token to access Audit Log API with only this permission enabled.

**important:** A token with the **Can access Audit logs** permission doesn’t use dataset restrictions for the Audit Log data. Instead, the token provides access to Audit Log data across all datasets.

For more information on API tokens, see [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens.htm) on Salesforce Help.

When using [cURL](https://curl.se/docs/manpage.html) to interact with the API, you can use the `-u "apiKeyId:apiKeySecret"` command-line option to send your API Key ID and API Key Secret. cURL automatically converts the `apiKeyId:apiKeySecret` pair into a Base64-encoded string and adds `Authorization: Basic <base64-encoded-API-token>` to the request header.

## Example Request

The following is an example API request sent using cURL.

```bash
curl -H 'Content-Type: application/json' \
     -u "<apiKeyId>:<apiKeySecret>" \
     "https://<accountName>.<instance>.evergage.com/api/audit/list?page=1&pageSize=50&startDate=2023-03-01T00:00:00.000Z&endDate=2023-03-10T00:00:00.000Z"
```

## Example Response

```json
{
    "page": 1,
    "pageSize": 9,
    "count": 706,
    "startDate": "2023-03-10T00:00:00.000Z",
    "endDate": "2023-03-23T00:00:00.000Z"
    "items": [
        {
            "date": "2023-03-22T13:01:54.451Z",
            "tenantId": "my_tenant_id",
            "employee": {
                "ipAddress": "2.2.2.2"
            },
            "type": "Authentication",
            "operation": {
                "name": "Auth",
                "detail": [
                    "LoginSuccess"
                ]
            },
            "object": {
                "id": "test@salesforce.com"
            }
        },
        {
            "date": "2023-03-22T12:01:52.917Z",
            "tenantId": "my_tenant_id",
            "datasetId": "my_dataset_id",
            "employee": {
                "id": "test@salesforce.com",
                "emailAddress": "test@salesforce.com"
            },
            "type": "Campaign Template",
            "operation": {
                "name": "Update",
                "detail": [
                    "draft-serverSideTypeScript"
                ]
            },
            "object": {
                "id": "TFz6G"
            }
        },
        {
            "date": "2023-03-22T11:46:28.255Z",
            "tenantId": "my_tenant_id",
            "datasetId": "my_dataset_id",
            "employee": {
                "id": "test@salesforce.com",
                "emailAddress": "test@salesforce.com"
            },
            "type": "Campaign Template",
            "operation": {
                "name": "Create"
            },
            "object": {
                "id": "TFz6G"
            }
        },
        {
            "date": "2023-03-22T11:12:30.821Z",
            "tenantId": "my_tenant_id",
            "datasetId": "my_dataset_id",
            "employee": {
                "id": "test@salesforce.com",
                "emailAddress": "test@salesforce.com"
            },
            "type": "Segment",
            "operation": {
                "name": "Update"
            },
            "object": {
                "id": "EBljH"
            }
        },
        {
            "date": "2023-03-22T11:12:04.440Z",
            "tenantId": "my_tenant_id",
            "datasetId": "my_dataset_id",
            "employee": {
                "id": "test@salesforce.com",
                "emailAddress": "test@salesforce.com"
            },
            "type": "Segment",
            "operation": {
                "name": "Create"
            },
            "object": {
                "id": "EBljH"
            }
        },
        {
            "date": "2023-03-22T11:09:57.150Z",
            "tenantId": "my_tenant_id",
            "datasetId": "my_dataset_id",
            "employee": {
                "id": "test@salesforce.com",
                "emailAddress": "test@salesforce.com"
            },
            "type": "Segment",
            "operation": {
                "name": "Update"
            },
            "object": {
                "id": "1zDIZ"
            }
        }
    ]
}
```

| Property                       | Optional | Data Type | Description                                                                                                                                                                                          |
| ------------------------------ | -------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `page`                         | No       | Number    | The requested page number. The value of the `page` query parameter you specified in the request, or the default value if no page number was specified.                                               |
| `pageSize`                     | No       | Number    | The requested page size. The value of the `pageSize` query parameter you specified in the request, or the default value if no page number was specified.                                             |
| `count`                        | No       | Number    | Number of records for the specified date range.                                                                                                                                                      |
| `startDate`                    | No       | String    | The start date in the ISO-8601 format used when filtering the results. For example: `2023-03-01T22:00:00.000Z`.                                                                                      |
| `endDate`                      | No       | String    | The end date in the ISO-8601 format used when filtering the results. For example: `2023-03-01T22:00:00.000Z`.                                                                                        |
| `items`                        | No       | Array     | An array of Audit Log events.                                                                                                                                                                        |
| `<Item>.date`                  | No       | String    | The event date for a record in the ISO-8601 format. For example: 2023-03-01T22:00:00.000Z.A string representation of the event date in the ISO-8601 format. For example: `2023-03-01T22:00:00.000Z`. |
| `<Item>.tenantId`              | No       | String    | Your Personalization `accountName`.                                                                                                                                                                  |
| `<Item>.datasetId`             | Yes      | String    | The dataset where an event occurred. This property doesn’t exist for global events like authentication.                                                                                              |
| `<Item>.employee.ipAddress`    | Yes      | String    | The IP address of the user associated with the audit event, if available.                                                                                                                            |
| `<Item>.employee.id`           | Yes      | String    | The Marketing Cloud user ID associated with the audit event, if available.                                                                                                                           |
| `<Item>.employee.emailAddress` | Yes      | String    | The Marketing Cloud user email address associated with the audit event, if available.                                                                                                                |
| `<Item>.type`                  | No       | String    | Audit Log event type. For example: `API Token`, `Authentication`, `Segment`, `Campaign`, and so on.                                                                                                  |
| `<Item>.operation.name`        | No       | String    | The type of operation performed. Examples of available options: `Create`, `Read`, `Update`, `Delete`, `Auth`, `Execute`, `TestExecute`.                                                              |
| `<Item>.operation.detail`      | Yes      | Array     | A list of optional additional details about the operation performed by the user.                                                                                                                     |
| `<Item>.object.id`             | Yes      | String    | A reference to the object that was affected by the logged operation.                                                                                                                                 |

## See Also

- _Salesforce Help_: [View the Personalization Audit Log](https://help.salesforce.com/s/articleView?id=sf.mc_pers_audit_log_viewing.htm)
- _Salesforce Help_: [Personalization API Tokens](https://help.salesforce.com/s/articleView?language=en_US&id=sf.mc_pers_api_tokens.htm)
