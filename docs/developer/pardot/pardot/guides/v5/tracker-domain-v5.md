---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 987d98fba610d53db53d0583848bc5d062a39dee4128394c21cb88848a8bf15b
title: Tracker Domain Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/tracker-domain-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/tracker-domain-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77aeabf8e8304bffa00ae7890be879286004b1d78b28a17bc48ccda77b4cfdd4
products:
  - Marketing Cloud Account Engagement
---
# Tracker Domain Object

Tracker domains give your visitors a seamless transition between your hosted pages and forms and your Account Engagement assets. Learn more about tracker domains in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_admin_tracker_domain_parent.htm).

The API to access the Tracker Domain object collection follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                       | **Ability Requirements**                                                                                                                                                                                                                                                                        |
| ------------- | ------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/tracker-domains/<id>?<params>` | Marketing > Content > Files > View ability<br> **OR** Marketing > Content > Custom Redirects > View ability<br> **OR** Marketing > Forms > Forms > View ability<br> **OR** Marketing > Forms > Form Handlers > View ability<br> **OR** Marketing > Landing Pages > Landing Pages > View ability |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/tracker-domains?<params>`      | Marketing > Content > Files > View ability<br> **OR** Marketing > Content > Custom Redirects > View ability<br> **OR** Marketing > Forms > Forms > View ability<br> **OR** Marketing > Forms > Form Handlers > View ability<br> **OR** Marketing > Landing Pages > Landing Pages > View ability |

## Fields

### Read-Only Fields

| **Field**           | **Type**                   | **Description**                                                                                                                                                                                                                                                                                                                                 |
| ------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                | Integer                    | ID of the object.                                                                                                                                                                                                                                                                                                                               |
| `domain`            | String                     | Hostname to which links using this tracker domain are resolved.                                                                                                                                                                                                                                                                                 |
| `isPrimary`         | Boolean                    | True if the tracker domain is primary tracker domain for the account. Only one tracker domain can be designated as the primary and must be unique across all Account Engagement accounts.                                                                                                                                                       |
| `isDeleted`         | Boolean                    | True if the object is in the recycle bin in Account Engagement.                                                                                                                                                                                                                                                                                 |
| `defaultCampaignId` | Integer                    | The ID of the default campaign for this tracker domain.                                                                                                                                                                                                                                                                                         |
| `httpsStatus`       | String                     | Identify if this tracker domain is using http or https.                                                                                                                                                                                                                                                                                         |
| `sslStatus`         | String                     | Status of SSL for this vanity tracker domain.                                                                                                                                                                                                                                                                                                   |
| `sslStatusDetails`  | String                     | Extra information for the status of SSL for this vanity tracker domain.                                                                                                                                                                                                                                                                         |
| `sslRequestedById`  | Integer                    | ID of the User who manually requested enabling SSL for this tracker domain.                                                                                                                                                                                                                                                                     |
| `validationStatus`  | String                     | The status can be default, validated or not validated                                                                                                                                                                                                                                                                                           |
| `validatedAt`       | DateTime                   | Time when this tracker domain validation became **validated**.                                                                                                                                                                                                                                                                                  |
| `vanityUrlStatus`   | String                     | Indicates whether this tracker domain can serve vanity urls.                                                                                                                                                                                                                                                                                    |
| `trackingCode`      | String                     | The tracking code for this object encoded as JSON string. A default campaign is required before generating tracking codes as well as enabling first party tracking in account settings. For more information read [here](https://releasenotes.docs.salesforce.com/en-us/summer20/release-notes/rn_sales_pardot_first_party_cookie_tracking.htm) |
| `createdAt`         | DateTime                   | Creation time of the object.                                                                                                                                                                                                                                                                                                                    |
| `updatedAt`         | DateTime                   | Last update time of the object.                                                                                                                                                                                                                                                                                                                 |
| `createdById`       | Integer                    | ID of the user who created this object.                                                                                                                                                                                                                                                                                                         |
| `updatedById`       | Integer                    | ID of the user who last updated this object.                                                                                                                                                                                                                                                                                                    |
| `createdBy`         | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who created this object. See documentation for User for fields.                                                                                                                                                                                                                                               |
| `updatedBy`         | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who last updated this object. See documentation for User for fields.                                                                                                                                                                                                                                          |
| `sslRequestedBy`    | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the User who manually requested enabling SSL for this tracker domain. See documentation for User for fields.                                                                                                                                                                                                           |
| `defaultCampaign`   | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md) | Campaign object representing the default campaign for this tracker domain. See documentation for Campaign for fields.                                                                                                                                                                                                                           |

## Tracker Domain Read

Retrieve a single tracker domain object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/tracker-domains/101?fields=id,domain,isPrimary,isDeleted
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 101,
    "domain": "tracked.example.com",
    "isPrimary": "true",
    "isDeleted": "false"
}
```

## Tracker Domain Query

Retrieving a collection of tracker domains follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`

Example request:

```bash
GET /api/v5/objects/tracker-domains?fields=id,domain,isPrimary,isDeleted&orderBy=id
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
            "domain": "tracked.example.com",
            "isPrimary": "true",
            "isDeleted": "false"
        }
    ]
}

```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**            | **Description**                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| `id`                     | Returns any tracker domains where ID is equal to the given integer value.                           |
| `idList`                 | Returns any tracker domains where ID is included in the given list of values.                       |
| `idGreaterThan`          | Returns any tracker domains where ID is greater than the specified value, non-inclusive.            |
| `idGreaterThanOrEqualTo` | Returns any tracker domains where ID is greater than or equal to the specified value.               |
| `idLessThan`             | Returns any tracker domains where ID is less than the specified value, non-inclusive.               |
| `idLessThanOrEqualTo`    | Returns any tracker domains where ID is less than or equal to the specified value.                  |
| `deleted`                | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example request:

```bash
GET /api/v5/objects/tracker-domains?fields=id,domain&orderBy=id desc&idGreaterThan=200&idLessThan=300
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
            "id": 282,
            "domain": "flyers.example.com"
        },
        {
            "id": 225,
            "domain": "promotions.example.com"
        },
        {
            "id": 207,
            "domain": "tracked.example.com"
        }
    ]
}

```
