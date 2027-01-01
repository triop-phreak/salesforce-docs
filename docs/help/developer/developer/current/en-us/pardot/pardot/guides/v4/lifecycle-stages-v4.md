---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 414a5f47824b065d90ebcabbc59e0d5fcc26b766faf79bb08e5c21e98ec04bc8
title: Lifecycle Stage Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v4/lifecycle-stages-v4.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/lifecycle-stages-v4.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83449f571bcf5283bc508ac8f4b5a1433a04e9682626c44a381777bf4c61c0f3
products:
  - Marketing Cloud Account Engagement
---
# Lifecycle Stage Object

Lifecycle stages define the steps on a sales journey. In Account Engagement, we define the following lifecycle stages:

- Visitor
- Prospect
- Marketing qualified lead (MQL)
- Sales qualified lead (SQL)
- Won opportunity
  Use lifecycle stage resources to learn about a prospect's current lifecycle stage, including the stage name and position. For information about how a prospect is moving through their lifecycle journey, see [Lifecycle History Resources](https://developer.salesforce.com/docs/marketing/pardot/guide/lifecycle-histories-v4.md). Learn more about prospect lifecycles in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_reporting_lifecycle_parent.htm).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Lifecycle Stage Resources

| Resource Name                                   | Operation | Description                                                                              |
| :---------------------------------------------- | :-------- | :--------------------------------------------------------------------------------------- |
| [Lifecycle Stage Query](#lifecycle-stage-query) | `GET`     | Request information for the lifecycle stage records that matches the specified criteria. |

## Lifecycle Stage Query

Request information for the lifecycle stage records that match the specified criteria. You can specify the lifecycle stage records and fields to request. A maximum of 200 records are returned. To return all lifecycle stage records, specify the output as `mobile`.

### URI

```bash
/api/lifecycleStage/version/4/do/query?...
```

### Parameters to Select Lifecycle Stage Records

Use these parameters to specify the lifecycle stage records to return. Parameters can be used in any combination and in any order unless otherwise specified.

**Notes:**

- Parameters must be URL-encoded.
- Dates and times must use [GNU Date Input Syntax](http://www.gnu.org/software/tar/manual/html_node/Date-input-formats.html) (for example, `yyyy-mm-dd:hh:ss:mm`).
- For a full listing of lifecycle stage fields see [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#lifecycle-stage).

| Parameter         | Type      | Possible Values      | Description                                                                        |
| ----------------- | --------- | -------------------- | ---------------------------------------------------------------------------------- |
| `id_greater_than` | `integer` | Any positive integer | Request lifecycle stage records that have an ID greater than the specified number. |
| `id_less_than`    | `integer` | Any positive integer | Request lifecycle stage records that have an ID less than the specified number.    |

### Parameters to Specify Which Results Are Returned

Use these parameters to specify the lifecycle stage fields to return, and how the lifecycle stage records are sorted.

| Parameter    | Type      | Possible Values                 | Description                                                                                                                                                                                                                                                                                                                        |
| ------------ | --------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `limit`      | `integer` | Any integer from 1 through 200. | The number of lifecycle stage records to return. Default value is 200.                                                                                                                                                                                                                                                             |
| `offset`     | `integer` | Any positive integer            | The number of lifecycle stage records to omit from the response (the number to "skip over"). **Example:** Retrieve a list of lifecycle stage records, omitting the 50 most recently updated records. Sort the query by the `position` field and use offset=50: `/api/lifecycleStage/version/4/do/query?sort_by=position&offset=50` |
| `sort_by`    | `string`  | `position`, `id`                | The field by which the results are sorted. See [Sort Order](#sort-order).                                                                                                                                                                                                                                                          |
| `sort_order` | `string`  | `ascending, descending`         | The sort order. The default value depends on which `sort_by` parameter you specify. See [Sort Order](#sort-order).                                                                                                                                                                                                                 |

### Sort Order

Use `sort_by` to specify which field Account Engagement uses to sort the results. Different fields have different default sort orders.

| **Value**  | **Default Sort Order** | **Description**                                               |
| ---------- | ---------------------- | ------------------------------------------------------------- |
| `position` | descending             | Sort the results by the lifecycle stage records' position.    |
| `id`       | ascending              | Sort the results by the lifecycle stage records' `id` fields. |

### XML Response for a Lifecycle Stage Query

```xml
<rsp stat="ok" version="1.0">
    <result>
        <total_results>...</total_results>
        <lifecycleStage>...</lifecycleStage>
        <lifecycleStage>...</lifecycleStage>
        <lifecycleStage>...</lifecycleStage>
    </result>
</rsp>
```

| **Tag**            | **Description**                                                                                                                                                                                                                                                |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<result>`         | Parent tag. Contains information about the lifecycle stage records that match the parameters specified in your query.                                                                                                                                          |
| `<total_results>`  | Contains the number of lifecycle stage records selected by the query. **Note:** The query request returns a maximum of 200 forms. If your query matches more than 200 lifecycle stage records, you can make several requests to retrieve all matching records. |
| `<lifecycleStage>` | The information about a single lifecycle stage. See [Lifecycle Stage](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#lifecycle-stage) in [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md) for a complete description of fields.                                           |
