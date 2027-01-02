---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c551f60aee847f55eb80e97d0e12dd6319072f732696f5520e1a54423ca1649d
title: Prospect Account Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/prospect-account-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/prospect-account-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a09ad6d373ca7163d007a1d8cf62a01ef1d5b473e076cd1e802f7592fff50598
products:
  - Marketing Cloud Account Engagement
---
# Prospect Account Object

Prospect accounts group prospect accounts that work for the same company under the same umbrella, keeping all the information about the company in one place. Use prospect account resources to request the name and Account Engagement ID of your prospect accounts. Learn more about prospect accounts in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_prospect_account_parent.htm).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

The API to access the Prospect Account object collection follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                         | **Ability Requirements**                    |
| ------------- | ------------- | ---------------------------------------------------------------------- | ------------------------------------------- |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/prospect-accounts/<id>?<params>` | Prospect > Prospect Accounts > View ability |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/prospect-accounts?<params>`      | Prospect > Prospect Accounts > View ability |

## Fields

### Read-Only Fields

| **Field**            | **Type**           | **Description**                                                                                                |
| -------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------- |
| `id`                 | Integer            | ID of the object.                                                                                              |
| `name`               | String             | Name of the object.                                                                                            |
| `salesforceId`       | String             | Salesforce Id of the object.                                                                                   |
| `isDeleted`          | Boolean            | True if the object is in the recycle bin in Account Engagement.                                                |
| `annualRevenue`      | String             | Annual Revenue of the object.                                                                                  |
| `billingAddressOne`  | String             | Billing Address of the object.                                                                                 |
| `billingAddressTwo`  | String             | Second Billing Address of the object.                                                                          |
| `billingCity`        | String             | City of the object.                                                                                            |
| `billingCountry`     | String             | County of the object.                                                                                          |
| `billingState`       | String             | State of the object.                                                                                           |
| `billingZip`         | String             | Zip of the object.                                                                                             |
| `description`        | String             | Description of the object.                                                                                     |
| `employees`          | String             | Employees of the object.                                                                                       |
| `fax`                | String             | Fax of the object.                                                                                             |
| `industry`           | String             | Industry of the object.                                                                                        |
| `number`             | String             | Number of the object.                                                                                          |
| `ownership`          | String             | Ownership of the object.                                                                                       |
| `phone`              | String             | Phone Number of the object.                                                                                    |
| `rating`             | String             | Rating of the object.                                                                                          |
| `shippingAddressOne` | String             | Shipping Address of the object.                                                                                |
| `shippingAddressTwo` | String             | Second Shipping Address of the object.                                                                         |
| `shippingCity`       | String             | Shipping Address city of the object.                                                                           |
| `shippingCountry`    | String             | Shipping Address country of the object.                                                                        |
| `shippingState`      | String             | Shipping Address state of the object.                                                                          |
| `shippingZip`        | String             | Shipping Address zip of the object.                                                                            |
| `sic`                | String             | SIC of the object.                                                                                             |
| `site`               | String             | Site of the object.                                                                                            |
| `tickerSymbol`       | String             | Ticker Symbol of the object.                                                                                   |
| `type`               | String             | Type of the object.                                                                                            |
| `website`            | String             | Website of the object.                                                                                         |
| `createdAt`          | DateTime           | Creation time of the object.                                                                                   |
| `updatedAt`          | DateTime           | Last update time of the object.                                                                                |
| `createdById`        | Integer            | ID of the user who created this object.                                                                        |
| `updatedById`        | Integer            | ID of the user who last updated this object.                                                                   |
| `assignedToId`       | Integer            | ID of the user who the object record is assigned to.                                                           |
| `createdBy`          | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md) | User object representing the user who created this object. See documentation for User for fields.              |
| `updatedBy`          | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md) | User object representing the user who last updated this object. See documentation for User for fields.         |
| `assignedTo`         | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md) | User object representing the user who the object record is assigned to. See documentation for User for fields. |

## Prospect Account Read

Retrieve a single prospect account object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/prospect-accounts/101?fields=id,name,isDeleted
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 101,
    "name": "Conference Venues",
    "isDeleted": "false"
}
```

## Prospect Account Query

Retrieving a collection of prospect accounts follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `salesforceId`

Example request:

```bash
GET /api/v5/objects/prospect-accounts?fields=id,name,isDeleted&orderBy=id
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "values": [
        {
            "id": 101,
            "name": "Conference Venues",
            "isDeleted": "false"
        }
    ]
}

```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**            | **Description**                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| `id`                     | Returns any prospect accounts where ID is equal to the given integer value.                         |
| `idList`                 | Returns any prospect accounts where ID is included in the given list of values.                     |
| `idGreaterThan`          | Returns any prospect accounts where ID is greater than the specified value, non-inclusive.          |
| `idGreaterThanOrEqualTo` | Returns any prospect accounts where ID is greater than or equal to the specified value.             |
| `idLessThan`             | Returns any prospect accounts where ID is less than the specified value, non-inclusive.             |
| `idLessThanOrEqualTo`    | Returns any prospect accounts where ID is less than or equal to the specified value.                |
| `deleted`                | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example request:

```bash
GET /api/v5/objects/prospect-accounts?fields=id,name&orderBy=id desc&idGreaterThan=200&idLessThan=300
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "values": [
        {
            "id": 225,
            "name": "Prospect Account 2"
        },
        {
            "id": 207,
            "name": "Prospect Account 1"
        }
    ]
}

```
