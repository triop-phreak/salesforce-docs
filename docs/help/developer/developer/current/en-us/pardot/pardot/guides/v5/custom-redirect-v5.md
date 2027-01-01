---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c209f8a8567c591631566aaf7b33c6dbf2788d654f37787db9031ab538d4b428
title: Custom Redirect Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/custom-redirect-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/custom-redirect-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 860a10e20b2c9d6fcac9a88b2c3fb29d6f5ed2cff1cc639458382534c67b326b
products:
  - Marketing Cloud Account Engagement
---
# Custom Redirect Object

Track links on your website or third-party site with Account Engagement’s custom redirects. For example, you can track a link on your Twitter page or a banner ad on a third-party site. When a user clicks a link, a corresponding activity is created on their profile. Learn about custom redirects in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_content_custom_redirects.htm).

The API to access Custom Redirects follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Supported Operations

| Operation  | Verb     | URL Format                                                                | Ability Requirements                                                                         |
| ---------- | -------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Read       | `GET`    | `https://pi.pardot.com/api/v5/objects/custom-redirects/<id>?<params>`     | Marketing > Content > Custom Redirects > View                                                |
| Create     | `POST`   | `https://pi.pardot.com/api/v5/objects/custom-redirects?<params>`          | Marketing > Content > Custom Redirects > Create                                              |
| Update     | `PATCH`  | `https://pi.pardot.com/api/v5/objects/custom-redirects/<id>?<params>`     | Marketing > Content > Custom Redirects > Create                                              |
| Delete     | `DELETE` | `https://pi.pardot.com/api/v5/objects/custom-redirects/<id>`              | Marketing > Content > Custom Redirects > Delete                                              |
| Query      | `GET`    | `https://pi.pardot.com/api/v5/objects/custom-redirects?<params>`          | Marketing > Content > Custom Redirects > View                                                |
| Add Tag    | `POST`   | `https://pi.pardot.com/api/v5/objects/custom-redirects/<id>/do/addTag`    | Marketing > Content > Custom Redirects > Create AND Marketing > Segmentation > Tags > Create |
| Remove Tag | `POST`   | `https://pi.pardot.com/api/v5/objects/custom-redirects/<id>/do/removeTag` | Marketing > Content > Custom Redirects > Create AND Marketing > Segmentation > Tags > Create |

## Fields

### Required Editable Fields

| **Field**        | **Type** | **Description**                                                                                                                              |
| ---------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`           | String   | Name of the object for identification in Account Engagement.                                                                                 |
| `campaignId`     | Integer  | Account Engagement Campaign related to this object.                                                                                          |
| `destinationUrl` | String   | A fully qualified URL. The visitor who clicks the custom redirect will be directed to this location. E.g. `https://example.com/content.html` |

### Optional Editable Fields

| **Field**         | **Type** | **Description**                                                                                                                                                   |
| ----------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `folderId`        | Integer  | ID of the folder containing this object. Uses the asset type's uncategorized folder if not specified on create.                                                   |
| `trackerDomainId` | Integer  | ID of the tracker domain to use in the URL for this object. Uses the primary tracker domain for the account if not specified on create.                           |
| `vanityUrlPath`   | String   | Vanity URL path (excluding protocol and host). Must be unique for each tracker domain. E.g. `/my-link`. The value assumes empty (`/`) if not specified on create. |

### Optional Google Analytics Fields

The following fields are only available if a Google Analytics connector is present. For more information, see the [Google Analytics documentation](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#trafficsources).

| **Field**    | **Type** | **Description**  |
| ------------ | -------- | ---------------- |
| `gaSource`   | String   | Campaign source  |
| `gaMedium`   | String   | Campaign medium  |
| `gaTerm`     | String   | Campaign keyword |
| `gaContent`  | String   | Campaign content |
| `gaCampaign` | String   | Campaign ID      |

### Read-Only Fields

| **Field**             | **Type**                              | **Description**                                                                                                                                                                                                              |
| --------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                  | Integer                               | ID of the object.                                                                                                                                                                                                            |
| `salesforceId`        | String                                | Salesforce Id of the object.                                                                                                                                                                                                 |
| `vanityUrl`           | String                                | Fully qualified vanity URL. Includes tracker domain and vanityUrlPath. E.g. `https://mytracked.example.com/my-link`                                                                                                          |
| `url`                 | String                                | Fully qualified tracked URL. Doesn't include Vanity URL. E.g. `https://mytracked.example.com/l/386175/2023-03-30/rnctj`                                                                                                      |
| `trackedUrl`          | String                                | Fully qualified tracked URL if Vanity URL isn't set, otherwise Vanity URL is returned.                                                                                                                                       |
| `bitlyIsPersonalized` | Boolean                               | True if a custom Bitly URL was set.                                                                                                                                                                                          |
| `bitlyShortUrl`       | String                                | If set, a fully qualified Bitly URL.                                                                                                                                                                                         |
| `isDeleted`           | Boolean                               | True if the object is in the recycle bin in Account Engagement.                                                                                                                                                              |
| `createdAt`           | DateTime                              | Creation time of the object.                                                                                                                                                                                                 |
| `updatedAt`           | DateTime                              | Last update time of the object.                                                                                                                                                                                              |
| `createdById`         | Integer                               | ID of the user who created this object.                                                                                                                                                                                      |
| `updatedById`         | Integer                               | ID of the user who last updated this object.                                                                                                                                                                                 |
| `createdBy`           | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                    | User object representing the user who created this object. See documentation for User for fields.                                                                                                                            |
| `updatedBy`           | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                    | User object representing the uer who last updated this object. See documentation for User for fields.                                                                                                                        |
| `trackerDomain`       | [TrackerDomain](https://developer.salesforce.com/docs/marketing/pardot/guide/tracker-domain-v5.md) | Tracker Domain object representing the tracker domain that was set on Create. See documentation for Tracker Domain for fields. A `null` value indicates that the object will use the default tracker domain for the account. |
| `campaign`            | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)            | Campaign object representing the campaign that was set on Create. See documentation for Campaign for fields.                                                                                                                 |
| `folder`              | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)                | JSON object representing the folder for this object. See documentation for Folder for fields.                                                                                                                                |

## Custom Redirect Create

A custom redirect POST request must have a JSON body with all required fields specified, as described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post).

Example request:

```json
POST /api/v5/objects/custom-redirects?fields=id,folderId,name,destinationUrl,campaignId,trackerDomainId,vanityUrlPath,vanityUrl,gaSource,gaMedium,gaTerm,gaContent,gaCampaign,createdAt,updatedAt,isDeleted,createdBy.username,updatedBy.username,trackerDomain.domain,campaign.name HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>

{
    "name": "Custom Redirect API",
    "destinationUrl": "https://example.com/destination.html",
    "campaignId": 1,
    "trackerDomainId": 2,
    "vanityUrlPath": "/an-example",
    "gaTerm": "Search Term"
}

```

Example response

This example does not show all headers, and whitespace has been added to make it easier to read.

```json
HTTP/1.1 201 Created
Content-Type: application/json
Location: https://pi.pardot.com/api/v5/objects/custom-redirects/8736?fields=id,folderId,name,destinationUrl,campaignId,trackerDomainId,vanityUrlPath,vanityUrl,gaSource,gaMedium,gaTerm,gaContent,gaCampaign,createdAt,updatedAt,isDeleted,createdBy.username,updatedBy.username,trackerDomain.domain,campaign.name

{
    "id": 8736,
    "folderId": 22,
    "name": "Custom Redirect API",
    "destinationUrl": "https://example.com/destination.html",
    "campaignId": 1,
    "trackerDomainId": 2,
    "vanityUrlPath": "/an-example",
    "vanityUrl": "https://mycompany.com/an-example",
    "gaSource": null,
    "gaMedium": null,
    "gaTerm": "Search Term",
    "gaContent": null,
    "gaCampaign": null,
    "createdAt": "2020-10-01T10:19:51-04:00",
    "updatedAt": "2020-10-01T10:19:51-04:00",
    "isDeleted": false,
    "createdBy": {
        "username": "jsmith@mycompany.com"
    },
    "updatedBy": {
        "username": "jsmith@mycompany.com"
    },
    "trackerDomain": {
        "domain": "mycompany.com"
    },
    "campaign": {
        "name": "Website Tracking"
    }
}

```

The fields in the response body and `Location` header are the same as the fields specified on the example request.

## Custom Redirect Update

Updating a custom redirect follows the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#update-using-patch).

## Custom Redirect Delete

Deleting a custom redirect follows the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#delete-using-delete).

## Custom Redirect Query

Retrieving a collection of custom redirects follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`

Example request:

```bash
GET /api/v5/objects/custom-redirects?fields=id,folderId,name,destinationUrl,campaignId,trackerDomainId,vanityUrlPath,vanityUrl,gaSource,gaMedium,gaTerm,gaContent,gaCampaign,createdAt,updatedAt,isDeleted,createdBy.username,updatedBy.username,trackerDomain.domain,campaign.name&orderBy=id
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
            "id": 8736,
            "folderId": 22,
            "name": "Custom Redirect API",
            "destinationUrl": "https://example.com/destination.html",
            "campaignId": 1,
            "trackerDomainId": 2,
            "vanityUrlPath": "/an-example",
            "vanityUrl": "https://mycompany.com/an-example",
            "gaSource": null,
            "gaMedium": null,
            "gaTerm": "Search Term",
            "gaContent": null,
            "gaCampaign": null,
            "createdAt": "2020-10-01T10:19:51-04:00",
            "updatedAt": "2020-10-01T10:19:51-04:00",
            "isDeleted": false,
            "createdBy": {
                "username": "jsmith@mycompany.com"
            },
            "updatedBy": {
                "username": "jsmith@mycompany.com"
            },
            "trackerDomain": {
                "domain": "mycompany.com"
            },
            "campaign": {
                "name": "Website Tracking"
            }
        }
    ]
}

```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**            | **Description**                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| `id`                     | Returns any custom redirects where ID is equal to the given integer value.                          |
| `idList`                 | Returns any custom redirects where ID is included in the given list of values.                      |
| `idGreaterThan`          | Returns any custom redirects where ID is greater than the specified value, non-inclusive.           |
| `idGreaterThanOrEqualTo` | Returns any custom redirects where ID is greater than or equal to the specified value.              |
| `idLessThan`             | Returns any custom redirects where ID is less than the specified value, non-inclusive.              |
| `idLessThanOrEqualTo`    | Returns any custom redirects where ID is less than or equal to the specified value.                 |
| `deleted`                | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example request:

```bash
GET /api/v5/objects/custom-redirects?fields=id,name&orderBy=id desc&idGreaterThan=150&idLessThan=200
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
            "id": 168,
            "name": "Spring Flyer Custom Redirect"
        },
        {
            "id": 151,
            "name": "Winter Flyer Custom Redirect"
        }
    ]
}

```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Custom Redirect object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/custom-redirect/1000/do/addTag
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "tagId": 100
}
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 610,
    "createdAt": "2024-09-23T18:26:49-04:00",
    "createdById": 250,
    "objectId": 1000,
    "objectType": "custom-redirect",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from a Custom Redirect object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST `https://pi.pardot.com/api/v5/objects/custom-redirect/1000/do/removeTag`
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "tagId": 100
}
```

Example Response

Returns code `204 no content`.
