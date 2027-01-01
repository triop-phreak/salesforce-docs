---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4924a03f96da7e33b8ffdd155a8ddc7f622ea5b5e44bbc51c3384dacb4eab189
title: TagObject Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v4/tag-objects-v4.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/tag-objects-v4.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ff6904ee18660046abf6c3f090145771317da2cdc8d98c9bbbf0309b5f3437a
products:
  - Marketing Cloud Account Engagement
---
# TagObject Object

Use tagObject resources to learn more about the Account Engagement objects that are tagged. Discover the type and ID of the tagged objects, the tag ID, and the time the tag was applied. Learn more about tags in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_segmentation_tags.htm).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## TagObject Resources

| Resource Name                       | Operation | Description                                                                 |
| :---------------------------------- | :-------- | :-------------------------------------------------------------------------- |
| [TagObject Query](#tagobject-query) | `GET`     | Request information for the tagObjects that matches the specified criteria. |
| [TagObject Read](#tagobject-read)   | `GET`     | Request information for a single tagObject.                                 |

## TagObject Query

Request information for the tagObjects that match the specified criteria. You can specify the tagObjects and fields to request. A maximum of 200 records are returned. To return all tagObjects, specify the output as `mobile`.

### URI

```bash
/api/tagObject/version/4/do/query?...
```

### Parameters to Select TagObject Records

Use these parameters to specify the tagObjects to return. Parameters can be used in any combination and in any order unless otherwise specified.

**Notes:**

- Parameters must be URL-encoded.
- Dates and times must use [GNU Date Input Syntax](http://www.gnu.org/software/tar/manual/html_node/Date-input-formats.html) (for example, `yyyy-mm-dd:hh:ss:mm`).
- For a full listing of tagObject fields see [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#tag-object).

| Parameter         | Type                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Possible Values                                                                  | Description                                                                                                                                                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `created_after`   | `string`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`,`<custom_time>`  | Request tagObjects created after the specified time. **Example:** To request forms created in 2020, use `/api/tagObject/version/4/do/query?created_after=2019-12-31 24:59:59`.                                                                                   |
| `created_before`  | `string`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`, `<custom_time>` | Request tagObjects created before the specified time. Doesn’t include tagObjects created _at_ the specified time. **Example**: To request tagObjects created before today (but not created today), use `/api/tagObject/version/4/do/query?created_before=today`. |
| `id_greater_than` | `integer`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Any positive integer                                                             | Request tagObjects that have an ID greater than the specified number.                                                                                                                                                                                            |
| `id_less_than`    | `integer`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Any positive integer                                                             | Request tagObjects that have an ID less than the specified number.                                                                                                                                                                                               |
| `tag_id`          | `integer`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Any positive integer                                                             | Request tagObjects with the specified tag id.                                                                                                                                                                                                                    |
| `type`            | `Automation`, `Block`, `Campaign`, `Competitor`, `Prospect Custom Field`, `Custom URL`, `Drip Program`, `Email`, `Email Draft`, `Email Template`, `Email Template Draft`, `File`, `Form`, `Form Field`, `Form Handler`, `Group`, `Keyword`, `Landing Page`, `Layout Template`, `List`, `Opportunity`, `Paid Search Campaign`, `Personalization`, `Profile`, `Prospect`, `Prospect Default Field`, `Segmentation Rule`, `Site`, `Site Search`, `Social Message`, `User`, `Dynamic Content` | Any positive integer                                                             | Request tagObjects with the specified type.                                                                                                                                                                                                                      |
| `object_id`       | `integer`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Any positive integer                                                             | Request tagObjects with the specified object id. Must be used together with the `type` parameter.                                                                                                                                                                |

### Parameters to Specify Which Results Are Returned

Use these parameters to specify the tagObject fields to return, and how the tagObjects are sorted.

| Parameter    | Type      | Possible Values                 | Description                                                                                                                                                                                                                                                                             |
| ------------ | --------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `limit`      | `integer` | Any integer from 1 through 200. | The number of tagObjects to return. Default value is 200.                                                                                                                                                                                                                               |
| `offset`     | `integer` | Any positive integer            | The number of tagObjects to omit from the response (the number to "skip over"). **Example:** Retrieve a list of tagObjects, omitting the 50 most recently updated records. Sort the query by the `id` field and use offset=50: `/api/tagObject/version/4/do/query?sort_by=id&offset=50` |
| `sort_by`    | `string`  | `created_at`, `updated_at`      | The field by which the results are sorted. See [Sort Order](#sort-order).                                                                                                                                                                                                               |
| `sort_order` | `string`  | `ascending, descending`         | The sort order. The default value depends on which `sort_by` parameter you specify. See [Sort Order](#sort-order).                                                                                                                                                                      |

### Sort Order

Use `sort_by` to specify which field Account Engagement uses to sort the results. Different fields have different default sort orders.

| **Value**    | **Default Sort Order** | **Description**                                              |
| ------------ | ---------------------- | ------------------------------------------------------------ |
| `created_at` | descending             | Sort the results by the tagObjects' `created_at` timestamps. |
| `id`         | ascending              | Sort the results by the tagObjects' `id` fields.             |

## TagObject Read

Request information for a single tagObject.

### URI

```bash
/api/tagObject/version/4/do/read/id/<ID>
```

Replace `<ID>` with the Account Engagement ID of the tagObject.

### Example

Request information about the tagObject with ID 1234.

```bash
/api/tagObject/version/4/do/read/id/1234
```

## XML Response

The XML response for a query request contains information for multiple tagObjects. The XML response for a read request contains information for a single tagObject.

### XML Response for a TagObject Query

```bash
<rsp stat="ok" version="1.0">
    <result>
        <total_results>...</total_results>
        <tagObject>...</tagObject>
        <tagObject>...</tagObject>
        <tagObject>...</tagObject>
    </result>
</rsp>
```

| **Tag**           | **Description**                                                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<result>`        | Parent tag. Contains information about the tagObjects that match the parameters specified in your query.                                                                                                                              |
| `<total_results>` | Contains the number of tagObjects selected by the query. **Note** The query request returns a maximum of 200 tagObjects. If your query matches more than 200 records, you can make several requests to retrieve all matching records. |
| `<tagObject>`     | The information about a single tagObject. See [TagObject](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#tag-object) in [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md) for a complete description of fields.                                   |

### XML Response for a TagObject Read

```bash
<?xml version="1.0" encoding="UTF-8"?>
<rsp stat="ok" version="1.0">
    <tagObject>
        <id>1234</id>
        <tag_id>4567</tag_id>
        <type>Prospect</type>
        <object_id>1000</object_id>
        <created_at>2020-10-15 10:09:22</created_at>
    </tagObject>
</rsp>
```

| **Tag**       | **Description**                                                                                                                                                                            |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `<tagObject>` | The information about a single tagObject. See [TagObject](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#tag-object) in [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md) for a description of fields. |
