---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 746c93c6c7f02dfa857315d6eebb552ac7c3dd16c6eca8b94cf46212cc2a7059
title: POST /contacts/v1/contacts/actions/delete/configSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/ContactsDeleteConfigStatus.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/ContactsDeleteConfigStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fff989c212aacccaa1931beb411d451eb267cfbdd512416f080fb8fe2a7ed41d
products:
  - Marketing Cloud Engagement
---
# POST /contacts/v1/contacts/actions/delete/configSettings

## Overview

Sets the configuration settings for the Contact Delete framework and components.

### JSON Parameters



| Name                 | Type   |              | Description                                                                                        |
| -------------------- | ------ | ------------ | -------------------------------------------------------------------------------------------------- |
| **items**            | array  | **Required** | Key value pairs of configuration settings you are modifying.                                       |
| **items.SettingKey** | string | **Required** | Configuration setting key to modify. This key supports only the SuppressionRestoreUntilDays value. |
| **items.Value**      | string | **Required** | Value of the setting to modify. A value of -1 = 0 days. A value of 1 = 1 day.                      |

## Usage

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /contacts/v1/contacts/actions/delete/configSettings
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "items" : [{
            "settingKey" : "SuppressionRestoreUntilDays",
            "value" : "-1"
        }
    ]
}
```

### Example Response

```js
HTTP/1.1 200 Ok
{
"rowsEffected": 1,
"requestServiceMessageID": "c23e6308-1115-4655-aa83-da59712e40eb",
"responseDateTime": "2018-03-15T12:08:36.9709486-04:00",
"resultMessages": [],
"serviceMessageID": "57813e4a-3fa7-4058-9118-4c85752bbaf1"
}
```
