---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f763b103b11ef67b3d4c26bed1ef7deb568699b3a907b43665e5cda3c72de855
title: Dynamic Content Variation Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/dynamic-content-variation.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/dynamic-content-variation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a500cfa8f539ab450c6a6f89bbd165691878f9c99b2f7ed1ade6048ecca3a607
products:
  - Marketing Cloud Account Engagement
---
# Dynamic Content Variation Object

Dynamic content personalizes parts of your website based on what you know about a viewer. Variations are the blocks of content that are displayed to prospects dynamically, based on criteria. Learn more about dynamic content in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_content_dynamic_content_parent.htm).

The API to access the dynamic content variation object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                                  | **Ability Requirements**                   |
| ------------- | ------------- | ------------------------------------------------------------------------------- | ------------------------------------------ |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/dynamic-content-variations/<id>?<params>` | Content > Dynamic Content > View ability   |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/dynamic-content-variations?<params>`      | Content > Dynamic Content > View ability   |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/dynamic-content-variations?<params>`      | Content > Dynamic Content > Create ability |

## Fields

### Required Fields

| **Field**          | **Type** | **Description**                                                                                                          |
| ------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------ |
| `dynamicContentId` | Integer  | ID of the dynamic content this variation is associated with.                                                             |
| `operator`         | Enum     | The operator found in the logic used to set the criteria for a variation. See [Operator Enums](#operator) below.         |
| `value1`           | String   | The value found in the logic used to set the criteria for a variation. All operators except `between` require one value. |

### Optional Fields

| **Field** | **Type** | **Description**                                                                                                                                                     |
| --------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content` | String   | The text content of the variation.                                                                                                                                  |
| `value2`  | String   | The value found in the logic used to set the criteria for a variation when using the `between` operator. All other [operators](#operator) don't support two values. |

### Read-Only Fields

| **Field**        | **Type**                                 | **Description**                                                                                                                                                           |
| ---------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`             | Integer                                  | Account Engagement ID for this dynamic content variation.                                                                                                                 |
| `comparison`     | String                                   | The logic used to set the criteria for a variation. This field works together with the Dynamic Content `basedOn` field to determine which variation a prospect is served. |
| `dynamicContent` | [Dynamic Content](https://developer.salesforce.com/docs/marketing/pardot/guide/dynamic-content-v5.md) | The dynamic content the variation is associated with.                                                                                                                     |

## Dynamic Content Variation Read

Retrieve a single dynamic content variation following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example Request

```text
GET /api/v5/objects/dynamic-content-variations/1000?fields=id,dynamicContentId,comparison,content HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
{
  "id": 3381,
  "comparison": "is \"Pre\" Conversion",
  "content": "Learn More",
  "dynamicContentId": 1119
}
```

## Dynamic Content Variation Query

Retrieve a collection of dynamic content variations following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

### Sortable Fields

- `id`

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**                          | **Description**                                                                                     |
| -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                                   | Returns any dynamic content variation where ID is equal to the given integer value.                 |
| `idList`                               | Returns any dynamic content variation where ID is included in the given list of values.             |
| `idGreaterThan`                        | Returns any dynamic content variation where ID is greater than the specified value, non-inclusive.  |
| `idGreaterThanOrEqualTo`               | Returns any dynamic content variation where ID is greater than or equal to the specified value.     |
| `idLessThan`                           | Returns any dynamic content variation where ID is less than the specified value, non-inclusive.     |
| `idLessThanOrEqualTo`                  | Returns any dynamic content variation where ID is less than or equal to the specified value.        |
| `dynamicContentId`                     | Returns any dynamic content variation whose dynamic content ID is equal to the given integer value. |
| `dynamicContentIdGreaterThan`          | Returns any dynamic content variation where ID is greater than the specified value, non-inclusive.  |
| `dynamicContentIdGreaterThanOrEqualTo` | Returns any dynamic content variation where ID is greater than or equal to the specified value.     |
| `dynamicContentIdLessThan`             | Returns any dynamic content variation where ID is less than the specified value, non-inclusive.     |
| `dynamicContentIdLessThanOrEqualTo`    | Returns any dynamic content variation where ID is less than or equal to the specified value.        |

Example Request

```text
GET /api/v5/objects/dynamic-content-variations?fields=id,dynamicContentId,comparison,content&dynamicContentId=1115 HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```text
HTTP/1.1 200 OK
Content-Type: application/json
```

```json
"values": [
    {
        "id": 1000,
        "comparison": "is less than or equal to A+",
        "content": "Variation 1",
        "dynamicContentId": 1115
    },
    {
        "id": 1001,
        "comparison": "is CTO",
        "content": "Lead your organization to more efficiency.",
        "dynamicContentId": 1115
    }
]
```

## Dynamic Content Create

Create a single dynamic content variation following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post).

Example request:

```text
POST /api/v5/objects/dynamic-content-variations?fields=id,dynamicContentId,comparison,content,operator,value1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

```json
{
  "dynamicContentId": 1115,
  "operator": "less-than-or-equal",
  "value1": "A+",
  "content": "Variation 1"
}
```

Example response:

```text
HTTP/1.1 201 OK
Content-Type: application/json
```

```json
{
  "id": 1000,
  "comparison": "is less than or equal to A+",
  "content": "Variation 1",
  "dynamicContentId": 1115,
  "operator": "less-than-or-equal",
  "value1": "A+"
}
```

## Enums

The object supports these enums.

### Operator

- `is`
- `contains`
- `between`
- `less-than`
- `less-than-or-equal`
- `greater-than`
- `greater-than-or-equal`
