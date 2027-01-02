---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8173b31f22a123343efd3364aa2c206293b4b1f8378cd3d04642c4c2c09da40
title: Account Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/account-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/account-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 137ba5638fd22378296181df797721ff844c6782a7871c2d555222b47932757f
products:
  - Marketing Cloud Account Engagement
---
# Account Object

Use the account resource to learn about the current user's Account Engagement instance, such as the address, website URL, and account level. Learn more about accounts in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_admin_account_settings_reference.htm).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

The API to access the Account object collection follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| Operation | Verb  | URL Format                                              | Ability Requirements                    |
| --------- | ----- | ------------------------------------------------------- | --------------------------------------- |
| Read      | `GET` | `https://pi.pardot.com/api/v5/objects/account?<params>` | Admin > Account > Edit Settings ability |

## Fields

### Read-Only Fields

| **Field**              | **Type**                   | **Description**                                                                                               |
| ---------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `id`                   | Integer                    | Account Engagement ID for this instance.                                                                      |
| `company`              | String                     | Account company.                                                                                              |
| `level`                | String                     | The level of product for the account.                                                                         |
| `website`              | String                     | Account website.                                                                                              |
| `pluginCampaignId`     | Integer                    | Plugin ID for account campaign.                                                                               |
| `addressOne`           | String                     | Account contact address, line 1.                                                                              |
| `addressTwo`           | String                     | Account contact address, line 2.                                                                              |
| `city`                 | String                     | Account contact city.                                                                                         |
| `state`                | String                     | Account contact state.                                                                                        |
| `zip`                  | String                     | Account contact territory.                                                                                    |
| `territory`            | String                     | Account contact ZIP code.                                                                                     |
| `country`              | String                     | Account contact country (full string).                                                                        |
| `phone`                | String                     | Account contact phone number.                                                                                 |
| `fax`                  | String                     | Account contact fax number.                                                                                   |
| `adminId`              | Integer                    | ID of the individual who is the admin for this account.                                                       |
| `createdAt`            | DateTime                   | The timestamp of when this object was created.                                                                |
| `updatedAt`            | DateTime                   | The timestamp of when this object was last updated.                                                           |
| `maximumDailyApiCalls` | Integer                    | Maximum daily API requests based on the timezone for this account.                                            |
| `apiCallsUsed `        | Integer                    | Total daily API requests based on the timezone for this account.                                              |
| `createdById`          | Integer                    | ID of the individual who created this object.                                                                 |
| `updatedById`          | Integer                    | ID of the individual who created this object.                                                                 |
| `admin`                | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the admin for this account. See documentation for User for fields.                   |
| `createdBy`            | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who created this object. See documentation for User for fields.             |
| `updatedBy`            | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who last updated this object. See documentation for User for fields.        |
| `pluginCampaign`       | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md) | Campaign object representing the plugin campaign for this account. See documentation for Campaign for fields. |

## Account Read

Retrieve a single account object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/account?fields=id,company,level,website,adminId,maximumDailyApiCalls,apiCallsUsed
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 1,
    "adminId": 1,
    "apiCallsUsed": 4,
    "company": "Solaris Panels",
    "level": "Ultimate Edition (Based on Email)",
    "maximumDailyApiCalls": 100000,
    "website": "http://www.solaris-panels.com/"
}
```
