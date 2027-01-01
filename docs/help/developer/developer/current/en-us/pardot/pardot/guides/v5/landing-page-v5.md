---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e80772b4960ef2b4d35e8c799ad6c096bb745f11e606f3f2421f7643f1fd14f
title: Landing Page Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/landing-page-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/landing-page-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b11258c51bb41bf3c63942ce47eebad3e3116bb99320f71ba77054636c7fbe6
products:
  - Marketing Cloud Account Engagement
---
# Landing Page Object

A landing page is a web page that a visitor reaches after clicking a link or advertisement. This page generally displays content that’s specific to the advertisement, search keyword, or link clicked. Landing page visitors can be more likely to convert when you present them with relevant, actionable content.

Learn more about landing pages in [Salesforce Help](https://help.salesforce.com/s/articleView?id=sf.pardot_landing_pages_parent.htm).

The API to access the Landing Page object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                         | **Ability Requirements**                                                           |
| ------------- | ------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/landing-pages?<params>`          | Landing Pages > Landing Page > Create                                              |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/landing-pages/<id>?<params>`     | Landing Pages > Landing Page > View                                                |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/landing-pages?<params>`          | Landing Pages > Landing Page > View                                                |
| Add Tag       | `POST`        | `https://pi.pardot.com/api/v5/objects/landing-pages/<id>/do/addTag`    | Landing Pages > Landing Page > Create AND Marketing > Segmentation > Tags > Create |
| Remove Tag    | `POST`        | `https://pi.pardot.com/api/v5/objects/landing-pages/<id>/do/removeTag` | Landing Pages > Landing Page > Create AND Marketing > Segmentation > Tags > Create |
| Copy to CMS   | `POST`        | `https://pi.pardot.com/api/v5/objects/landing-pages/<id>/do/copyToCms` | Landing Pages > Landing Page > Copy to CMS                                         |

## Fields

### Required Editable Fields

| **Field**    | **Type** | **Description**                                              |
| ------------ | -------- | ------------------------------------------------------------ |
| `name`       | String   | Name of the object for identification in Account Engagement. |
| `campaignId` | Integer  | ID of the campaign related to this object.                   |

### Optional Editable Fields

| **Field**               | **Type** | **Description**                                                                                                                                                                                                                                                                                                                                                                         |
|-------------------------|----------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `folderId`              | Integer  | ID of the folder containing this object.                                                                                                                                                                                                                                                                                                                                                |
| `formId`                | Integer  | ID of the form related to this object.                                                                                                                                                                                                                                                                                                                                                  |
| `layoutTemplateId`      | Integer  | ID of the layout template related to this object.                                                                                                                                                                                                                                                                                                                                       |
| `title`                 | String   | The landing page's title.                                                                                                                                                                                                                                                                                                                                                               |
| `description`           | String   | The landing page's meta description. Used for SEO.                                                                                                                                                                                                                                                                                                                                      |
| `isDoNotIndex`          | Boolean  | True if the landing page is hidden from search engine indexing.                                                                                                                                                                                                                                                                                                                         |
| `vanityUrlPath`         | String   | The unique path for the asset, used to create the vanity URL.                                                                                                                                                                                                                                                                                                                           |
| `scriptFragment`        | String   | The script specified for a landing page using a stock template. This field isn’t queryable.                                                                                                                                                                                                                                                                                             |
| `redirectLocation`      | String   | The redirect URL used if the prospect is redirected instead of showing the thank you content.                                                                                                                                                                                                                                                                                           |
| `trackerDomainId`       | Integer  | ID of the tracker domain associated with this object.                                                                                                                                                                                                                                                                                                                                   |
| `archiveDate`           | Date     | The landing page's archive date('yyyy-mm-dd').                                                                                                                                                                                                                                                                                                                                          |
| `content`               | String   | The editable content if using a stock template. This field isn’t queryable.                                                                                                                                                                                                                                                                                                             |
| `openingGeneralContent` | String   | If using a layout template without `pardot-region` attributes, this value is displayed in the `%%form-opening-general-content%%` tag. [More info](https://help.salesforce.com/s/articleView?id=sf.pardot_forms_layout_template_form_code.htm&type=5). This field isn’t queryable.                                                                                                       |
| `regionContent`         | String   | If using a layout template that contains [pardot-region](https://help.salesforce.com/s/articleView?id=sf.pardot_landing_pages_content_regions.htm&type=5) attributes, the values here override the default values in the layout template. For default values in the layout template, see [Layout Template](https://developer.salesforce.com/docs/marketing/pardot/guide/layout-template-v5.md#required-editable-fields). This field isn’t queryable. |

### Read-Only Fields

| **Field**               | **Type**                                 | **Description**                                                                                                                                                                                                          |
| ----------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `id`                    | Integer                                  | ID of the object.                                                                                                                                                                                                        |
| `salesforceId`          | String                                   | Salesforce Id of the object.                                                                                                                                                                                             |
| `isDeleted`             | Boolean                                  | True if the object is in the recycle bin in Account Engagement.                                                                                                                                                          |
| `createdById`           | Integer                                  | ID of the user who created this object.                                                                                                                                                                                  |
| `createdAt`             | DateTime                                 | Creation time of the object.                                                                                                                                                                                             |
| `updatedAt`             | DateTime                                 | Last update time of the object.                                                                                                                                                                                          |
| `updatedById`           | Integer                                  | ID of the user who last updated this object.                                                                                                                                                                             |
| `layoutType`            | Enum                                     | Specifies where the landing page was created. See [Landing Page Layout Type Enum](#layout-type).                                                                                                                         |
| `layoutCss`             | String                                   | The CSS code for the layout template. This field isn’t queryable.                                                                                                                                                        |
| `layoutCssGenerated`    | String                                   | The generated CSS code for the layout template. This field isn’t queryable.                                                                                                                                              |
| `layoutTableBorder`     | Integer                                  | Specifies the layout table border width.                                                                                                                                                                                 |
| `isUseRedirectLocation` | Boolean                                  | True if the prospect is redirected instead of showing the form thank you content.                                                                                                                                        |
| `bitlyIsPersonalized`   | Boolean                                  | True if the object has a bitly URL that is personalized.                                                                                                                                                                 |
| `bitlyShortUrl`         | String                                   | The bit.ly URL of the landing page, if present.                                                                                                                                                                          |
| `url`                   | String                                   | The link for the landing page.                                                                                                                                                                                           |
| `vanityUrl`             | String                                   | The vanity URL of the landing page, if present.                                                                                                                                                                          |
| `layoutTemplate`        | [Layout Template](https://developer.salesforce.com/docs/marketing/pardot/guide/layout-template-v5.md) | Layout Template object representing the layout template associated with the landing page. See the documentation for Layout Template for fields.                                                                          |
| `form`                  | [Form](https://developer.salesforce.com/docs/marketing/pardot/guide/form-v5.md)                       | Form object representing the form associated with the landing page. See the documentation for Form for fields.                                                                                                           |
| `createdBy`             | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                       | User object representing the user who created this object. See documentation for User for fields.                                                                                                                        |
| `updatedBy`             | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                       | User object representing the user who last updated this object. See documentation for User for fields.                                                                                                                   |
| `trackerDomain`         | [TrackerDomain](https://developer.salesforce.com/docs/marketing/pardot/guide/tracker-domain-v5.md)    | Tracker Domain object representing the tracker domain that was set on Create. See documentation for Tracker Domain for fields. A `null` value indicates that the object uses the default tracker domain for the account. |
| `campaign`              | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)               | Campaign object representing the campaign that was set on Create. See documentation for Campaign for fields.                                                                                                             |
| `folder`                | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)                   | JSON object representing the folder for this object. See documentation for Folder for fields.                                                                                                                            |
| `salesforceCmsId`       | String                                   | The ID of the copied landing page when using `copyToCms`. If the landing page isn't successfully copied, the value is `null`.                                                                                            |

### Layout Template Region

- Learn more about region in [Control Which Landing Page Content Users Can Change](https://help.salesforce.com/s/articleView?id=sf.pardot_landing_pages_content_regions.htm&type=5).
- The value for `regionContent` is a comma-separated enumeration of the regions. It follows this format, where `regionName` is the value of the `pardot-region` attribute to the HTML element defined in the layout template.

```json
"regionContent": {
    "regionName": {
        "field1": "fieldValue1",
        "field2": "fieldValue2"
    }
}
```

- The fields for each region change depending on the type of region.

| **Field Name** | **Data Type** | **Region Type**                                                                  |
| -------------- | ------------- | -------------------------------------------------------------------------------- |
| alt            | String        | Image                                                                            |
| height         | String        | Image                                                                            |
| width          | String        | Image                                                                            |
| src            | String        | Image                                                                            |
| href           | String        | Link                                                                             |
| target         | String        | Link                                                                             |
| content        | String        | <ul><li>HTML</li><li>Simple</li><li>Basic</li><li>WYSIWYG</li><li>None</li></ul> |

## Landing Page Create

A Landing Page POST request must have a JSON body with all of the required fields specified. HTML content in the request must be escaped.

### Create with Stock Template

- The `content` field is optional and doesn't provide the `layoutTemplateId` field.

Example request:

```json
POST /api/v5/objects/landing-pages?fields=id,name,campaignId,formId,layoutTemplateId,layoutType,title,content,archiveDate HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "name": "stock template",
    "campaignId": 1,
    "title": "Webinar Registration",
    "content": "<div id=\"content\" style=\"height: 600px;\"><div class=\"block\"><div class=\"container\" style=\"width: 960px; min-height: 300px; height: 600px;\" id=\"obj-0\"> <div class=\"text_block ui-draggable-handle\" rel=\"text\" style=\"position: absolute; width: 400px; top: 20px; left: 19px;\" id=\"obj-1\"><p>I never even dreamed invoicing could be so easy!</p></div></div></div></div>",
    "archiveDate": "2024-11-01"
}
```

Example response:

This example doesn't show all the headers. Whitespace has been added to make it easier to read.

```json
HTTP/1.1 201 Created
Content-Type: application/json
https://pi.pardot.com/api/v5/objects/landing-pages/68?fields=id,name,campaignId,formId,layoutTemplateId,layoutType,title,content,archiveDate

{
    "id": 68,
    "archiveDate": "2024-11-01",
    "campaignId": 1,
    "formId": null,
    "layoutTemplateId": null,
    "layoutType": "landing page builder",
    "name": "stock template",
    "content":  "<div id=\"content\" style=\"height: 600px;\"><div class=\"block\"><div class=\"container\" style=\"width: 960px; min-height: 300px; height: 600px;\" id=\"obj-0\"> <div class=\"text_block ui-draggable-handle\" rel=\"text\" style=\"position: absolute; width: 400px; top: 20px; left: 19px;\" id=\"obj-1\"><p>I never even dreamed invoicing could be so easy!</p></div></div></div></div>",
    "title": "Webinar Registration"
}
```

### Create with Layout Template that Doesn’t Contain a Region

- The `layoutTemplateId` field is required and the `openingGeneralContent` field is optional.

Example request:

```json
POST /api/v5/objects/landing-pages?fields=id,name,campaignId,formId,layoutTemplateId,layoutType,title,openingGeneralContent,archiveDate HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "name": "my template without region",
    "campaignId": 1,
    "formId": 1,
    "layoutTemplateId": 2,
    "title": "Webinar Registration",
    "openingGeneralContent": "<p>Request Free Trial</p>",
    "archiveDate": "2024-11-01"
}
```

Example response:

This example doesn't show all the headers. Whitespace has been added to make it easier to read.

```json
HTTP/1.1 201 Created
Content-Type: application/json
https://pi.pardot.com/api/v5/objects/landing-pages/68?fields=id,name,campaignId,formId,layoutTemplateId,layoutType,title,openingGeneralContent,archiveDate

{
    "id": 68,
    "archiveDate": "2024-11-01",
    "campaignId": 1,
    "formId": 1,
    "layoutTemplateId": 2,
    "layoutType": "layout template",
    "name": "my template without region",
    "openingGeneralContent": "<p>Request Free Trial</p>",
    "title": "Webinar Registration"
}
```

### Create with Layout Template that Contains Regions

- The `layoutTemplateId` field is required and the `regionContent` field is optional.

Example request:

```json
POST /api/v5/objects/landing-pages?fields=id,name,campaignId,formId,layoutTemplateId,layoutType,title,regionContent,trackerDomainId,vanityUrl,archiveDate HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "name": "my template with region",
    "campaignId": 1,
    "formId": 1,
    "layoutTemplateId": 7,
    "title": "Webinar Registration",
    "regionContent": {
        "imageRegionName": {
            "alt": "Lenoxsoft Dashboard",
            "height": "300",
            "width": "200",
            "src": "https://www.lenoxsoft.com/wp-content/uploads/2014/12/lenoxsoft-dashboard.png"
        },
        "linkRegionName": {
            "href": "https://www.lenoxsoft.com",
            "target": "_blank"
        },
        "simpleRegionName": {
            "content": "LenoxSoft has everything you need to easily automate invoicing and quickly collect payments."
        }
    },
    "archiveDate": "2024-11-01"
}
```

Example response:

This example doesn't show all the headers. Whitespace has been added to make it easier to read.

```json
HTTP/1.1 201 Created
Content-Type: application/json
https://pi.pardot.com/api/v5/objects/landing-pages/71?fields=id,name,campaignId,formId,layoutTemplateId,layoutType,title,regionContent,trackerDomainId,vanityUrl,archiveDate

{
    "id": 71,
    "archiveDate": "2024-11-01",
    "campaignId": 1,
    "formId": 1,
    "layoutTemplateId": 7,
    "layoutType": "layout template",
    "name": "my template with region",
    "regionContent": {
        "imageRegionName": {
            "alt": "Lenoxsoft Dashboard",
            "height": "300",
            "src": "https://www.lenoxsoft.com/wp-content/uploads/2014/12/lenoxsoft-dashboard.png",
            "width": "200"
        },
        "linkRegionName": {
            "href": "https://www.lenoxsoft.com",
            "target": "_blank"
        },
        "simpleRegionName": {
            "content": "LenoxSoft has everything you need to easily automate invoicing and quickly collect payments."
        }
    },
    "title": "Webinar Registration",
    "trackerDomainId": null,
    "vanityUrl": null
}
```

Examples include extra spaces for readability and don't always include headers. The fields in the response body and `Location` header match the fields specified on the example request.

## Landing Page Read

Retrieve a single landing page following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/landing-pages/3403?fields=id,name,salesforceId,isDeleted,createdById,createdAt,updatedById,updatedAt,campaignId,formId,layoutTemplateId,title,description,isDoNotIndex,vanityUrl,vanityUrlPath,redirectLocation,isUseRedirectLocation,bitlyIsPersonalized,bitlyShortUrl,trackerDomainId,folderId,regionContent,content,openingGeneralContent HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 2001,
    "bitlyIsPersonalized": false,
    "bitlyShortUrl": "http://bit.ly/2A5eZz0",
    "campaignId": 3000,
    "content": null,
    "createdAt": "2021-05-10T07:07:12-07:00",
    "createdById": 50000,
    "description": "Poor expense practices aren’t just a headache. They impact your bottom line. Download our white paper today!",
    "folderId": 700,
    "formId": 1000,
    "isDeleted": false,
    "isDoNotIndex": false,
    "isUseRedirectLocation": false,
    "name": "Expense Management White Paper",
    "openingGeneralContent": null,
    "redirectLocation": null,
    "regionContent": null,
    "salesforceId": null,
    "scriptFragment": null,
    "title": "LenoxSoft White Paper",
    "trackerDomainId": null,
    "updatedAt": "2021-05-10T07:30:02-07:00",
    "updatedById": 50000,
    "vanityUrl": null,
    "vanityUrlPath": null
}
```

## Landing Page Query

Retrieving a collection of landing pages follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

Example request:

```bash
GET /api/v5/objects/landing-pages?fields=id,name,salesforceId HTTP/1.1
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
            "id": 1000,
            "name": "Expense Management White Paper",
            "salesforceId": 5000
        },
        {
            "id": 1002,
            "name": "Expense Management White Paper (Version B)",
            "salesforceId": 5003
        },
        {
            "id": 3000,
            "name": "Payroll Webinar Registration",
            "salesforceId": 6000
        }
    ]
}


```

### Sortable Fields

When executing a query, these fields can be specified. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`
- `updatedAt`

### Filtering Results

When executing a query, these parameters are used to filter the returned results. These parameters are specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any landing pages where ID is equal to the given integer value.                             |
| `idList`                   | Returns any landing pages where ID is included in the given list of values.                         |
| `idGreaterThan`            | Returns any landing pages where ID is greater than the specified value, non-inclusive.              |
| `idGreaterThanOrEqualTo`   | Returns any landing pages where the ID is greater than or equal to the specified value.             |
| `idLessThan`               | Returns any landing pages where ID is less than the specified value, non-inclusive.                 |
| `idLessThanOrEqualTo`      | Returns any landing pages where the ID is less than or equal to the specified value.                |
| `name`                     | Returns any landing pages where Name is equal to the given string value.                            |
| `createdAt`                | Returns any landing pages where CreatedAt is equal to the given datetime value.                     |
| `createdAtAfter`           | Returns any landing pages where CreatedAt is after the given datetime value, non-inclusive.         |
| `createdAtAfterOrEqualTo`  | Returns any landing pages where CreatedAt is after or equal to the given datetime value.            |
| `createdAtBefore`          | Returns any landing pages where CreatedAt is before the given datetime value, non-inclusive.        |
| `createdAtBeforeOrEqualTo` | Returns any landing pages where CreatedAt is before or equal to the given datetime value.           |
| `updatedAt`                | Returns any landing pages where UpdatedAt is equal to the given datetime value.                     |
| `updatedAtAfter`           | Returns any landing pages where UpdatedAt is after the given datetime value, non-inclusive.         |
| `updatedAtAfterOrEqualTo`  | Returns any landing pages where UpdatedAt is after or equal to the given datetime value.            |
| `updatedAtBefore`          | Returns any landing pages where UpdatedAt is before the given datetime value, non-inclusive.        |
| `updatedAtBeforeOrEqualTo` | Returns any landing pages where UpdatedAt is before or equal to the given datetime value.           |
| `layoutType`               | Returns any landing pages where LayoutType is equal to the given string value.                      |
| `deleted`                  | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example request:

```bash
GET /api/v5/objects/landing-pages?fields=id,name,salesforceId&idGreaterThan=3000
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
            "id": 3000,
            "name": "Payroll Webinar Registration",
            "salesforceId": 6000
        }
    ]
}
```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Landing Page object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST `https://pi.pardot.com/api/v5/objects/landing-pages/1000/do/addTag`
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
    "objectType": "landing-page",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from a Landing Page object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST `https://pi.pardot.com/api/v5/objects/landing-pages/1000/do/removeTag`
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "tagId": 100
}
```

Example Response

Returns code `204 no content`.

## Copy to CMS

Copy a landing page to your Salesforce CMS Marketing workspace.

Example Request

```
POST https://pi.pardot.com/api/v5/objects/landing-pages/1000/do/copyToCms
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "ids": [1, 2]
}
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "numRecordsQueued": 2
}
```

---

## Enums

### Layout Type

- `Layout Template` : The builder for classic landing page with a layout template.
- `Landing Page Builder` : The builder for classic landing page with a preformatted stock template.
- `Legacy Page Builder` : The legacy builder.
- `Salesforce Builder` : The builder for enhanced landing page experience.
