---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4569498debdc6e2c874bcd57713f214bc85f1c4269ef393d634b892636fc5720
title: Custom Field Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v3/custom-fields-v3.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/custom-fields-v3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0712a4f9c61311c9e0fed99c42f647fed492c85f9e77a3fda7c260d5a61d88d7
products:
  - Marketing Cloud Account Engagement
---
# Custom Field Object

Use custom fields to capture and track more data about your prospects. You can use custom fields in forms and sync the Account Engagement fields with Salesforce fields. Learn more about Account Engagement fields in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_forms_prospect_fields.htm).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Custom Field Resources

| Resource Name                               | Operation          | Description                                                                  |
| :------------------------------------------ | :----------------- | :--------------------------------------------------------------------------- |
| [Custom Field Create](#custom-field-create) | `POST`             | Create a custom field.                                                       |
| [Custom Field Read](#custom-field-read)     | `GET`              | Request detailed information for a single custom field.                      |
| [Custom Field Update](#custom-field-update) | `POST`             | Update a custom field's value.                                               |
| [Custom Field Delete](#custom-field-delete) | `POST` or `DELETE` | Delete a custom field.                                                       |
| [Custom Field Query](#custom-field-query)   | `GET`              | Request information for the custom fields that match the specified criteria. |

## Custom Field Create

Create a custom field with the specified name and API name.

### URI

```bash
/api/customField/version/3/do/create?...
```

### Parameters

The following parameters are required to create a new custom field:

| Parameter  | Type   | Description                       |
| ---------- | ------ | --------------------------------- |
| `name`     | string | The name of the custom field.     |
| `field_id` | string | The API name of the custom field. |

Parameters can include any editable field in the Custom Field object. For a list of fields in the Custom Field object, see [Custom Field](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#custom-field).

### Example

Create a custom field of type integer with the name "Partner Level" and the API name "PARTNER_LEVEL_c," which doesn’t allow multiple values.

```bash
POST /api/customField/version/3/do/create? HTTP/1.1
Host: pi.pardot.com
Content-Type: application/x-www-form-urlencoded
Authorization: Bearer <ACCESS_TOKEN>
Pardot-Business-Unit-Id: <PARDOT_BUSINESS_UNIT_ID>

name=Partner Level&field_id=PARTNER_LEVEL__c&type=3&is_record_multiple_responses=false
```

## Custom Field Delete

Delete a custom field specified by custom field ID.

### URI

```bash
/api/customField/version/3/do/delete/id/<ID>
```

Replace `<ID>` with the ID of the custom field.

### Example

Delete the custom field with ID 5746xx.

```bash
/api/customField/version/3/do/delete/id/5746xx
```

## Custom Field Read

Request information about the specified custom field.

### URI

```bash
/api/customField/version/3/do/read/id/<ID>?..
```

Replace `<ID>` with the ID of the custom field.

### Example

Request the information for the custom field with ID 12341xxx

```bash
/api/customField/version/3/do/read/id/12341xxx
```

## Custom Field Query

Request information about custom fields that match the specified criteria. You can specify which custom field records and fields to request. A maximum of 200 custom fields are returned. To return all custom fields, specify the output as `mobile`.

**tip:** To request information about a specific custom field, use [Custom Field Read](#custom-field-read).

### URI

```bash
/api/customField/version/3/do/query?...
```

### Parameters to Select Custom Fields

Use these parameters to specify which custom fields are returned. Parameters can be used in any combination and any order unless otherwise specified.

**Notes:**

- Parameters must be URL-encoded.
- Dates and times must use [GNU Date Input Syntax](http://www.gnu.org/software/tar/manual/html_node/Date-input-formats.html) (`yyyy-mm-dd:hh:ss:mm`).
- For a full listing of custom fields see [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#custom-field).

| Parameter         | Type      | Options                                                                          | Description                                                                                                                                                                                                                                                                                         |
| ----------------- | --------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `created_after`   | `string`  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`,`<custom_time>`  | Request custom fields created after the specified time. **Example:** To request forms created in 2020, use `/api/customField/version/3/do/query?created_after=2019-12-31 24:59:59`.                                                                                                                 |
| `created_before`  | `string`  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`, `<custom_time>` | Request custom fields created before the specified date and time. Does not include custom fields created at the specified time. `<custom_time>` **Example**: to request custom fields created before today (but not created today), use `/api/customField/version/3/do/query?created_before=today`. |
| `id_greater_than` | `integer` | Any positive integer                                                             | Requests custom fields that have an ID greater than the specified number.                                                                                                                                                                                                                           |
| `id_less_than`    | `integer` | Any positive integer                                                             | Returns custom fields that have an ID less than the specified number.                                                                                                                                                                                                                               |

### Parameters to Specify Which Results Are Returned

Use these parameters to specify which custom fields are returned, and how the custom fields are sorted.

| Parameter    | Type      | Options                                    | Description                                                                                                                                                                                                                                                                                                           |
| ------------ | --------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `limit`      | `integer` | Any integer from 1 through 200             | The number of custom fields to return. Default value is 200.                                                                                                                                                                                                                                                          |
| `offset`     | `integer` | Any positive integer                       | The number of custom fields to omit from the response (the number to "skip over"). **Example:** Retrieve a list of custom fields, omitting the 50 most recently updated custom fields. Sort the query by the `updated_at` field and use offset=50: `/api/customField/version/3/do/query?offset=50&sort_by=created_at` |
| `sort_by`    | `string`  | `created_at`, `id`, `probability`, `value` | The field by which the results are sorted. See [Sort Order](#sort-order).                                                                                                                                                                                                                                             |
| `sort_order` | `string`  | `ascending, descending`                    | The sort order. The default value depends on which `sort_by` parameter you specify. See [Sort Order](#sort-order).                                                                                                                                                                                                    |

### Sort Order

Use the `sort_by` parameter to specify which field Account Engagement uses to sort the results. Different fields have different default sort orders.

| **Value**    | **Default Sort Order** | **Description**                                                 |
| ------------ | ---------------------- | --------------------------------------------------------------- |
| `created_at` | descending             | Sort the results by the custom fields' `created_at` timestamps. |
| `id`         | ascending              | Sort the results by the custom fields' `id` fields.             |
| `name`       | ascending              | Sort the results by the custom fields' `name` fields.           |

## Custom Field Update

Updates information for the specified custom field. Specify the custom field by custom field ID. Fields that are not specified in the request are not changed. To clear a field, use a null value.

Returns an updated version of the custom field.

### URI

```bash
/api/customField/version/3/do/update/id/<ID>?...
```

Replace `<ID>` with the ID of the custom field.

### Parameters

You can use any field in a Custom Field object as a parameter. For a list of fields in a Custom Field object, see [Custom Field](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#custom-field).

### Example

To update a custom field's name to "CONTACTED", use the following POST command:

```bash
POST /api/customField/version/3/do/update/id/1234XXX? HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <ACCESS TOKEN>
Pardot-Business-Unit-Id: <BUSINESS UNIT ID>

name=CONTACTED&field_id=CONTACTED_C

```

## XML Response

The XML response for a query request contains information about multiple custom fields. The XML response for a read request contains information about a single custom field.

### XML Response for Custom Field Query

```xml
<rsp stat="ok" version="1.0">
    <result>
        <total_results>...</total_results>
        <custom field>...</customField>
        <custom field>...</customField>
        <custom field>...</customField>
    </result>
</rsp>
```

| **Tag**           | **Description**                                                                                                                                                                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<result>`        | Parent tag. Contains the custom fields that match the parameters specified in your query.                                                                                                                                                       |
| `<total_results>` | The number of custom fields selected by the query. **Note:** The query request returns a maximum of 200 custom fields. If your query matches more than 200 custom fields, you can make several requests to retrieve all matching custom fields. |
| `<customField>`   | The information for a single custom field. See [Custom Field](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#custom-field).                                                                                                                                       |

### XML Response for Custom Field Read

```xml
<rsp stat="ok" version="1.0">
    <customField>
        <id>1070</id>
        <name>Checkbox Field</name>
        <field_id>Checkbox_Field</field_id>
        <type>Checkbox</type>
        <type_id>3</type_id>
        <crm_id>Alt_Email__c</crm_id>
        <is_record_multiple_responses>true</is_record_multiple_responses>
        <is_use_values>false</is_use_values>
        <created_at>2014-09-19 11:43:36</created_at>
        <updated_at>2014-11-19 05:04:17</updated_at>
    </customField>
</rsp>
```

| **Tag**         | **Description**                                                                                           |
| --------------- | --------------------------------------------------------------------------------------------------------- |
| `<customField>` | The information for a single custom field. See [Custom Field](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#custom-field). |
