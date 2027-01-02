---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8937f3d8fde7754783235b6926d1274348d45a9c8b0343eeeba39ffb5d84262b
title: POST /sms/v1/contacts/queueImport/{id}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/queueContactImport.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/queueContactImport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00d238e9fbdaea6ede9d79511875b3c79d3dcff5e36039a41dfa3afdaf504496
products:
  - Marketing Cloud Engagement
---
# POST /sms/v1/contacts/queueImport/{id}

## Overview

Queues a contact import.

### URL Parameters



| Name       | Type   |              | Description |
| ---------- | ------ | ------------ | ----------- |
| **listId** | string | **Required** | the list id |

### JSON Parameters



| Name                      | Type    |     | Description                                                  |
| ------------------------- | ------- | --- | ------------------------------------------------------------ |
| **shortCode**             | string  |     | The short code                                               |
| **keyword**               | string  |     | The keyword                                                  |
| **sendEmailNotification** | boolean |     | Send email notification                                      |
| **emailAddress**          | string  |     | Email address the notification goes to                       |
| **importMappingType**     | string  |     | Field mapping type                                           |
| **fileName**              | string  |     | The name of the file, including extensions                   |
| **fileType**              | string  |     | The only type supported is csv                               |
| **isFirstRowHeader**      | boolean |     | Flag indicating whether or not the first row is the header   |
| **fieldMaps**             | array   |     | List of field maps includes destination, ordinal, and source |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /sms/v1/contacts/queueImport/UEhwdktFWXpFZUs3Z3hRUW45R2dBQTo2Mzow
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "ListId": "UEhwdktFWXpFZUs3Z3hRUW45R2dBQTo2Mzow",
    "ShortCode": "90913",
    "Keyword": "WELCOME",
    "SendEmailNotification": "true",
    "EmailAddress": "example@example.com",
    "ImportMappingType": "MapByOrdinal",
    "FileName": "testdata.csv",
    "FileType": "csv",
    "IsFirstRowHeader": "true",
    "FieldMaps": [
        {
            "destination": "_MobileNumber",
            "ordinal": 2,
            "source": "mobile number"
        },
        {
            "destination": "_CountryCode",
            "ordinal": 3,
            "source": "locale"
        },
        {
            "destination": "_SubscriberKey",
            "ordinal": 1,
            "source": "subscriber key"
        }
    ]
}
```

**Example Response**

```js
HTTP/1.1 202 Accepted
{
    "tokenId": "NzY2MTU6NDI6MA"
}
```
