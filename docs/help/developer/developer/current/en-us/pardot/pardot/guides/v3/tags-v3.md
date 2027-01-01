---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9aa2db8f48092df8d188034b1f3e4379fb0bf0f6b89a8f328107cdc070b51511
title: Tag Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v3/tags-v3.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/tags-v3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4482d459199299255eaa1cec841c0420a2cd87ff025a4b2c1e7e13c7e0854a91
products:
  - Marketing Cloud Account Engagement
---
# Tag Object

Use tag resources to learn more about your Account Engagement tags. You can tag every asset in Account Engagement (including prospects and content) with keywords or key phrases. Use tags to classify, sort, and filter your Account Engagement information. Learn more about tags in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.Account Engagement_segmentation_tags.htm).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Tag Resources

| Resource Name           | Operation | Description                                                     |
| :---------------------- | :-------- | :-------------------------------------------------------------- |
| [Tag Query](#tag-query) | `GET`     | Request information for tags that match the specified criteria. |
| [Tag Read](#tag-read)   | `GET`     | Request information for a single tag.                           |

## Tag Query

Request information for the tags that match the specified criteria. You can specify the tags and fields to request. A maximum of 200 records are returned. To return all tags, specify the output as `mobile`.

### URI

```bash
/api/tag/version/3/do/query?...
```

### Parameters to Select Tags

Use these parameters to specify the tags to return. Parameters can be used in any combination and in any order unless otherwise specified.

**Notes:**

- Parameters must be URL-encoded.
- Dates and times must use [GNU Date Input Syntax](http://www.gnu.org/software/tar/manual/html_node/Date-input-formats.html) (for example, `yyyy-mm-dd:hh:ss:mm`).
- For a full listing of tag fields see [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#tag).

| Parameter         | Type      | Possible Values                                                                  | Description                                                                                                                                                                                                                              |
| ----------------- | --------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `created_after`   | `string`  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`,`<custom_time>`  | Request tags created after the specified time. **Example:** To request tags created in 2020, use `/api/tag/version/3/do/query?created_after=2019-12-31 24:59:59`.                                                                        |
| `created_before`  | `string`  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`, `<custom_time>` | Request tags created before the specified time. Doesn’t include tags created _at_ the specified time. **Example**: To request tags created before today (but not created today), use `/api/tag/version/3/do/query?created_before=today`. |
| `id_greater_than` | `integer` | Any positive integer                                                             | Request tags that have an ID greater than the specified number.                                                                                                                                                                          |
| `id_less_than`    | `integer` | Any positive integer                                                             | Request tags that have an ID less than the specified number.                                                                                                                                                                             |
| `name`            | `string`  | Any string                                                                       | Request tags that have the specified name.                                                                                                                                                                                               |
| `updated_after`   | `string`  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`, `<custom_time>` | Request tags that were last updated after the specified time.                                                                                                                                                                            |
| `updated_before`  | `string`  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`, `<custom_time>` | Request tags that were last updated before the specified time.                                                                                                                                                                           |

### Parameters to Specify Which Results Are Returned

Use these parameters to specify the tag fields to return, and how the tags are sorted.

| Parameter    | Type      | Possible Values                  | Description                                                                                                                                                                                                                                                                           |
| ------------ | --------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `limit`      | `integer` | Any integer from 1 through 200.  | The number of tags to return. Default value is 200.                                                                                                                                                                                                                                   |
| `offset`     | `integer` | Any positive integer             | The number of tags to omit from the response (the number to "skip over"). **Example:** Retrieve a list of tags, omitting the 50 most recently updated records. Sort the query by the `updated_at` field and use offset=50: `/api/tag/version/3/do/query?sort_by=updated_at&offset=50` |
| `sort_by`    | `string`  | `created_at`, `id`, `updated_at` | The field by which the results are sorted. See [Sort Order](#sort-order).                                                                                                                                                                                                             |
| `sort_order` | `string`  | `ascending, descending`          | The sort order. The default value depends on which `sort_by` parameter you specify. See [Sort Order](#sort-order).                                                                                                                                                                    |

### Sort Order

Use `sort_by` to specify which field Account Engagement uses to sort the results. Different fields have different default sort orders.

| **Value**    | **Default Sort Order** | **Description**                                        |
| ------------ | ---------------------- | ------------------------------------------------------ |
| `created_at` | descending             | Sort the results by the tags' `created_at` timestamps. |
| `id`         | ascending              | Sort the results by the tags' `id` fields.             |
| `updated_at` | descending             | Sort the results by the tags' `updated_at` timestamps. |

## Tag Read

Request information for a single tag.

### URI

```bash
/api/tag/version/3/do/read/id/<ID>
```

Replace `<ID>` with the Account Engagement ID of the tag.

### Example

Request information about the tag with ID 1234.

```bash
/api/tag/version/3/do/read/id/1234
```

## XML Response

The XML response for a query request contains information for multiple tags. The XML response for a read request contains information for a single tag.

### XML Response for a Tag Query

```xml
<rsp stat="ok" version="1.0">
    <result>
        <total_results>...</total_results>
        <tag>...</tag>
        <tag>...</tag>
        <tag>...</tag>
    </result>
</rsp>
```

| **Tag**           | **Description**                                                                                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<result>`        | Parent tag. Contains information about the tags that match the parameters specified in your query.                                                                                                                        |
| `<total_results>` | Contains the number of tags selected by the query. **Note** The query request returns a maximum of 200 tags. If your query matches more than 200 records, you can make several requests to retrieve all matching records. |
| `<tag>`           | The information about a single tag. See [Tag](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#tag) in [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md) for a complete description of fields.                                          |

### XML Response for a Tag Read

```xml
<?xml version="1.0" encoding="UTF-8"?>
<rsp stat="ok" version="1.0">
    <tag>
        <id>1000</id>
        <name>competitor</name>
        <created_at>2020-10-15 19:46:16</created_at>
        <updated_at>2020-10-15 19:46:16</updated_at>
    </tag>
</rsp>
```

| **Tag** | **Description**                                                                                                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<tag>` | Contains information about a single tag. See [Tag](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#tag) in [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md) for a description of fields. |
