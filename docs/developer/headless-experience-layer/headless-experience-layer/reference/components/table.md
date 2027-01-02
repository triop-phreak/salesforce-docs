---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8d59dbb890da6b060ce5f58899a88ba2cf33af3b4dc1fd03bcb82c1ccc469d0
title: Table
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/table.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/table.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9825d63e854d45fd3e01010da27e2408bce8cc92c82ad7c96392a564a191a3a6
products:
  - Salesforce Platform
---
# Table

**`tile/table`**

Shows tabular data with column definitions and row data. Columns define structure (key, header, alignment). Rows are key-value objects mapping column keys to cell values.

## Properties

| Name           | Required | Lightning Type           | Default   | Description                                                                                                                                                        |
| -------------- | -------- | ------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| appearance     | No       | `lightning__textType`    | `default` | The visual style for the table. Valid values include `default` for standard, `bordered` for emphasized cell borders, or `striped` for alternating row backgrounds. |
| caption        | Yes      | `lightning__textType`    |           | Accessible description of the table content and purpose.                                                                                                           |
| columns        | Yes      | `lightning__listType`    |           | Defines each column with a key (data field identifier), header (display text), and optional alignment. The column order determines the display order.              |
| isStickyHeader | No       | `lightning__booleanType` | false     | Specifies whether the header row remains fixed at the top during vertical scrolling.                                                                               |
| pagination     | No       | `lightning__objectType`  |           | Optional pagination configuration. When provided, the table shows pagination controls and one page of data at a time.                                              |
| rows           | Yes      | `lightning__listType`    |           | An array of data objects. Each object's keys correspond to column key values; values are string, number, or boolean cell content.                                  |
| size           | No       | `lightning__textType`    | `md`      | The cell density for the table. Valid values include `sm` for compact, or `md` (default) for standard.                                                             |
| sort           | No       | `lightning__objectType`  |           | Initial sort state identifying a column key and direction. When present, a sort indicator appears in the column header.                                            |

## Usage

Use a table to present structured data across rows and columns, such as a list of records, a price sheet, or a status report.

Define the shape with `columns`. Each column has a `key` that maps to a field in the row data and a `header` for the display label. Provide the data as `rows`, where each object's keys match the column keys. Always set `caption` to describe the table's contents for accessibility.

```json
{
  "definition": "tile/table",
  "attributes": {
    "columns": [
      { "key": "name", "header": "Name" },
      { "key": "email", "header": "Email" },
      { "key": "role", "header": "Role" }
    ],
    "rows": [
      { "name": "John Doe", "email": "john@example.com", "role": "Admin" },
      { "name": "Jane Smith", "email": "jane@example.com", "role": "User" }
    ],
    "caption": "Employee contact information"
  }
}
```

To render a column as something other than plain text, set its `columnType` value as described in the [Column Type](#column-type) section. Right-align numeric columns with `align` so the digits line up.

```json
{
  "definition": "tile/table",
  "attributes": {
    "columns": [
      { "key": "id", "header": "ID" },
      { "key": "product", "header": "Product" },
      {
        "key": "price",
        "header": "Price",
        "align": "right",
        "columnType": {
          "type": "number",
          "format": "currency",
          "currencyCode": "USD",
          "minimumFractionDigits": 2
        }
      }
    ],
    "rows": [
      { "id": "1", "product": "Widget A", "price": 29.99 },
      { "id": "2", "product": "Widget B", "price": 39.99 }
    ],
    "caption": "Product price list",
    "appearance": "striped"
  }
}
```

To break a long data set into pages, add `pagination` with a `pageSize`.

```json
{
  "definition": "tile/table",
  "attributes": {
    "columns": [{ "key": "name", "header": "Name" }],
    "rows": [],
    "caption": "Team members",
    "pagination": { "pageSize": 20 }
  }
}
```

To keep column headers visible while the body scrolls, set `isStickyHeader` to `true`.

```json
{
  "definition": "tile/table",
  "attributes": {
    "columns": [{ "key": "name", "header": "Name" }],
    "rows": [],
    "caption": "Team members",
    "isStickyHeader": true
  }
}
```

To show which column the data is sorted by, set `sort` to a `{ key, direction }` object, and mark columns `isSortable` so users can re-sort by clicking a header.

```json
{
  "definition": "tile/table",
  "attributes": {
    "columns": [
      { "key": "name", "header": "Name", "isSortable": true },
      { "key": "createdDate", "header": "Created", "isSortable": true }
    ],
    "rows": [],
    "caption": "Records",
    "sort": { "key": "createdDate", "direction": "desc" }
  }
}
```

To enable row filtering, mark columns `isFilterable`. Each filterable column appears appears in a filter panel with an input that matches its type:

- Text search for text and link columns
- A dropdown menu for picklist columns
- A min-max range for number columns
- A date range for date columns
- A true or false selection for boolean columns

```json
{
  "definition": "tile/table",
  "attributes": {
    "columns": [
      { "key": "name", "header": "Name", "isFilterable": true },
      {
        "key": "status",
        "header": "Status",
        "isFilterable": true,
        "columnType": {
          "type": "picklist",
          "options": [
            { "label": "Open", "value": "open" },
            { "label": "Closed", "value": "closed" }
          ]
        }
      }
    ],
    "rows": [],
    "caption": "Support tickets"
  }
}
```

## Child Components

`tile/table` can include `region` objects in the `children` array with this named region and these components.

- `toolbar`: Content shown in the table's toolbar that can contain a `tile/displayModeToggle` or [`tile/button`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/button.md) component.

To enable a widget to switch between inline and fullscreen display, use `tile/displayModeToggle`. This component appears as a toggle, which when clicked enables you to switch between inline and fullscreen presentation. The toggle stays hidden when the channel doesn't support the functionality, such as in Agentforce, MS Teams, and Slackbot.

This example adds `tile/displayModeToggle` to the `toolbar` region in `tile/table`.

```json
{
  "definition": "tile/table",
  "children": [
    {
      "type": "region",
      "name": "toolbar",
      "children": [
        {
          "definition": "tile/displayModeToggle",
          "attributes": {}
        }
      ]
    }
  ],
  "attributes": {
    "columns": [
      {
        "key": "name",
        "header": "Name"
      },
      {
        "key": "email",
        "header": "Email"
      },
      {
        "key": "role",
        "header": "Role",
        "columnType": {
          "type": "picklist",
          "options": [
            {
              "label": "Admin",
              "value": "admin"
            },
            {
              "label": "User",
              "value": "user"
            }
          ]
        }
      }
    ],
    "rows": [
      {
        "name": "John Doe",
        "email": "john@example.com",
        "role": "admin"
      },
      {
        "name": "Jane Smith",
        "email": "jane@example.com",
        "role": "user"
      }
    ],
    "caption": "Employee contact information",
    "appearance": "default",
    "size": "md"
  }
}
```

## Column Type

`tile/table` formats a column based on the type you specify. Only the en-US locale is supported.

The default column type is `text`. Set the `columnType` on a column with one of these types.

- `boolean`: Treats only literal `true` as true. All other values are false. Renders the value as a checked or unchecked read-only state icon.
- `date`: Formats ISO 8601 date strings or numeric Unix timestamps as a date with or without time. Control the output with `format`, `dateStyle`, and `timeStyle`.
- `link`: Renders cell values as clickable hyperlinks. Set `urlKey` to point at a separate row field for the URL when the display text and the URL destination differ. Otherwise, the cell value serves as both.
- `number`: Formats numeric values with locale-aware `decimal`, `percent`, or `currency` formatting, and sorts numerically rather than lexicographically. Currency accepts `currencyCode` and `currencyDisplayAs`. Set fraction digits with `minimumFractionDigits` and `maximumFractionDigits`.
- `picklist`: Resolves stored row values to human-readable labels from a defined set of `options`, each a `{ label, value }` pair. A value with no matching option falls back to the raw value.

### Boolean

Boolean columns show a yes-or-no value as a read-only state icon. The cell shows a checked icon when the value is `true` and an unchecked icon for any other value. Screen readers announce the icon as "True" or "False".

**note:** Cell values must be the boolean `true` or `false`, and not strings or numbers, such as `"true"` or `1`. A missing value, or any value other than `true`, renders as unchecked.

The `boolean` type has no other properties. To center the icons in the column, set `"align": "center"`.

When you specify `"isSortable": true`, ascending order lists `false` values before `true` values. When you specify `"isFilterable": true`, the filter panel provides a dropdown menu with All, True, and False options.

Here's an example that shows whether each team member is active. Filtering by **True** displays only the rows for Astro Nomical and Cloudy Goat.

```json
{
  "definition": "tile/table",
  "attributes": {
    "columns": [
      { "key": "name", "header": "Name" },
      {
        "key": "isActive",
        "header": "Active",
        "align": "center",
        "isFilterable": true,
        "columnType": { "type": "boolean" }
      }
    ],
    "rows": [
      { "name": "Astro Nomical", "isActive": true },
      { "name": "Codey Bear", "isActive": false },
      { "name": "Cloudy Goat", "isActive": true }
    ],
    "caption": "Team members"
  }
}
```

### Date and Time

The date type accepts several input formats: ISO 8601 strings such as `2024-01-15T14:30:00Z` or `2024-01-15`, and numeric Unix timestamps in milliseconds (`1705312200000`). If the value isn't a recognized date or time, the raw value is shown.

To control the verbosity of the date, use the `dateStyle` property with one of these values.

- `full`: Includes the day of week. For example, `Monday, January 15, 2024`.
- `long`: Includes the full month name. For example, `January 15, 2024`.
- `medium`: Abbreviates the month. For example, `Jan 15, 2024`.
- `short` (default): Uses the numeric format. For example, `1/15/24`.

To control how the time is formatted with `format:'datetime'`, use the `timeStyle` property with one of these values.

- `full`: Includes the timezone name. For example, `2:30:00 PM Pacific Standard Time`.
- `long`: Includes the timezone abbreviation. For example, `2:30:00 PM PST`.
- `medium`: Includes the seconds. For example, `2:30:00 PM`.
- `short` (default): Omits the seconds. For example, `2:30 PM`.

`timeStyle` is ignored for `format: 'date'`.

Here's an example of the `columnType` property that shows only the date by default.

```json
{
  "key": "date",
  "header": "Date",
  "columnType": {
    "type": "date"
  }
}
```

Here's an example of the `columnType` property that formats the output as `January 15, 2024, 2:30:00 PM`.

```json
{
  "key": "scheduled",
  "header": "Scheduled",
  "columnType": {
    "type": "date",
    "format": "datetime",
    "dateStyle": "long",
    "timeStyle": "medium"
  }
}
```

### Link

Format links in one of these ways:

- A URL-based link and a trailing arrow icon (default)
- A text link with a separate URL field and a trailing arrow icon
- An icon-only link

Links open in `target="_blank"` in a new tab or window. Customizing the link target isn't supported.

By default, a URL-based link renders as `https://www.example.com` with a trailing arrow icon.

```json
{
  "key": "name",
  "header": "Name",
  "columnType": {
    "type": "link"
  }
}
```

To render a text label instead of the actual URL, use the `urlKey` property to refer to the field that contains the URL.

```json
{
  "key": "person",
  "header": "Employee",
  "columnType": {
    "type": "link",
    "urlKey": "profileUrl"
  }
}
```

To render an icon-only link, specify `"iconOnly": true`.

```json
{
  "key": "open",
  "header": "Open in Salesforce",
  "align": "center",
  "columnType": {
    "type": "link",
    "urlKey": "recordUrl",
    "iconOnly": true
  }
}
```

For icon-only links, provide a descriptive label in the row data that explains what the link does. The column's `key` value provides the accessible name. In this example, the `key` value corresponds to the `open` property, which provides the value for the icon's accessible name. If the row value is empty, the `aria-label` description defaults to "Opens in new tab".

```json
{
  "name": "Alice Lee",
  "open": "Open Alice Lee's record",
  "recordUrl": "https://org.salesforce.com/lead/001"
}
```

Use only these URL schemes. Other schemes are ignored.

- `http://`
- `https://`
- `mailto:`
- `tel:`

### Number

Number columns provide formatting for locale-based decimal, percent, and currency. The `number` type supports these `format` values.

- `decimal` (default): Formats plain numbers with grouping separators.
- `percent`: Formats a decimal value as a percentage.
- `currency`: Formats a monetary amount with a currency symbol and includes grouping separators.

**note:** Cell values must be raw numeric strings or numbers, such as `1234.56` or `12345`, and not pre-formatted numbers, such as `1,234.56`. Non-numeric values render as plain text.

The decimal format adds grouping separators to numeric values.

```json
{
  "key": "quantity",
  "header": "Quantity",
  "columnType": { "type": "number", "format": "decimal" }
}
```

For example, `{ "quantity": 1234.567 }` is formatted as `1,234.567` for the en-US locale.

The `percent` format multiplies the value by 100 and appends a percent (%) sign. Valid values are decimal values between 0 and 1. For example, `{ "rate": 0.75 }` is formatted as `75%`.

```json
{
  "key": "rate",
  "header": "Rate",
  "columnType": { "type": "number", "format": "percent" }
}
```

A decimal value with more than 2 decimal points is rounded to the nearest hundredth. For example, `0.333` is formatted as `33%`.

The `currency` format includes grouping separators and a currency symbol. For example, `{ "price": 1234.56 }` is formatted as `$1,234.56` for the en-US locale.

```json
{
  "key": "price",
  "header": "Price",
  "columnType": {
    "type": "number",
    "format": "currency",
    "currencyCode": "USD"
  }
}
```

To control how the currency indicator appears alongside the formatted number, use these `currencyDisplayAs` values with the `currency` format.

- `symbol` (default): Prefixes the standard currency symbol, such as `$` or `€`.
- `narrowSymbol`: Prefixes the currency symbol without the code, such as `$1,234.56` instead of `US$1,234.56`.
- `code`: Prefixes the ISO 4217 currency code, such as `USD`.
- `name`: Appends the full currency name, such as "US dollars", as a suffix.

To control precision, use the `minimumFractionDigits` and `maximumFractionDigits` properties. The default behavior varies by format.

- `decimal`: A minimum of 0, a maximum of 3
- `percent`: A minimum of 0, a maximum of 0 (shows whole percent)
- `currency`: A minimum and maximum that depend on the currency, such as 2 for USD and 0 for JPY

Here's an example that enforces 2 decimal places on a USD currency column. Passing in the row data `{ "amount": 1234 }` renders as `$1,234.00`.

```json
{
  "key": "amount",
  "header": "Amount",
  "columnType": {
    "type": "number",
    "format": "currency",
    "currencyCode": "USD",
    "minimumFractionDigits": 2,
    "maximumFractionDigits": 2
  }
}
```

Here's an example that shows 1 decimal place on a decimal column. Passing in the row data `{ "average": 1234.567 }` renders as `1,234.6`.

```json
{
  "key": "average",
  "header": "Average",
  "columnType": {
    "type": "number",
    "format": "decimal",
    "maximumFractionDigits": 1
  }
}
```

For multiple currencies in a table, specify a row field that contains ISO 4217 currency codes. In this example, the `currencyCode` property provides the fallback value when the `currencyCodeKey` field is empty or missing. The `currencyCodeKey` property references `rows.currency`.

```json
{
  "columns": [
    { "key": "id", "header": "Order ID" },
    { "key": "customer", "header": "Customer" },
    {
      "key": "amount",
      "header": "Amount",
      "align": "right",
      "columnType": {
        "type": "number",
        "format": "currency",
        "currencyCode": "USD",
        "currencyCodeKey": "currency",
        "currencyDisplayAs": "code",
        "minimumFractionDigits": 2,
        "maximumFractionDigits": 2
      }
    }
  ],
  "rows": [
    { "id": "ORD-001", "customer": "Alice Johnson", "amount": 1234.56, "currency": "USD" },
    { "id": "ORD-002", "customer": "Bob Smith", "amount": 567.89, "currency": "EUR" },
    { "id": "ORD-003", "customer": "Carol White", "amount": 890.12, "currency": "GBP" }
  ]
}
```

This example renders as:

- `USD 1,234.56`
- `EUR 567.89`
- `GBP 890.12`

Accounting format, such as negative numbers in parentheses, isn't supported.

### Picklist

Columns that use the `picklist` type with `"isSortable": true` can be sorted by option definition order, rather than alphabetically. You control the sort order via the `options` array position.

When you specify `"isFilterable": true`, picklist columns also enable filtering through a dropdown menu instead of free-form text search. When a row value has no matching option, the raw value displays as a fallback.

Picklist columns resolve row data values from a predefined set of options. Cells display formatted labels for matching values while keeping underlying data unchanged.

The `picklist` type accepts an `options` array of label-value pairs. Each option requires two properties:

- `label`: The text displayed in the cell and filter dropdown menu.
- `value`: A unique string identifier matched against row data.

Here's an example that provides sorting and filtering based on three picklist values. Clicking the **Sort by** button updates the rows based on the `role` definition order (user, admin, developer), rather than alphabetically. Filtering by a specific role displays only the rows that match the selected role.

```json
{
  "definition": "tile/table",
  "attributes": {
    "columns": [
      {
        "key": "name",
        "header": "Name"
      },
      {
        "key": "role",
        "header": "Role",
        "isSortable": true,
        "isFilterable": true,
        "columnType": {
          "type": "picklist",
          "options": [
            {
              "label": "User",
              "value": "user"
            },
            {
              "label": "Admin",
              "value": "admin"
            },
            {
              "label": "Developer",
              "value": "developer"
            }
          ]
        }
      }
    ],
    "rows": [
      {
        "name": "John Doe",
        "role": "admin"
      },
      {
        "name": "Jane Smith",
        "role": "user"
      },
      {
        "name": "Astro Nomical",
        "role": "developer"
      }
    ],
    "caption": "Role information",
    "appearance": "default",
    "size": "md"
  }
}
```

## Sorting

Sorting behavior varies across column types.

- Date: Sorting is chronological based on ISO dates.
- Number: Sorting is numerical. Non-numerical values sort to the end.
- Picklist: Sorting is based on option definition order. Control the sort order via the `options` array position.
- Text and Link: Sorting is alphabetical for ascending and descending order.

## Filtering

Filtering behavior varies across column types.

- Date: Filtering is based on a date range picker.
- Number: Filtering is based on minimum and maximum range.
- Text and Link: Filtering is based on case-insensitive substring search.
- Picklist: Filtering is based on a dropdown menu with the predefined options.

## Appearance

Use these `appearance` values to control the table's border and row treatment.

- `default` (default): Standard presentation with minimal horizontal row dividers, for most tables.
- `bordered`: Emphasized borders on all cell edges. Use `bordered` for dense data where clear cell boundaries aid readability.
- `striped`: Alternating row background colors. Use `striped` for wide tables where the shading helps readers track across a row.

## Size

Use these `size` values to control the cell density.

- `sm`: Compact cell padding for space-constrained contexts such as chat, or for dense data that fits more rows at once.
- `md` (default): Standard, comfortable cell padding for most tables.

## Design Guidelines

Consider these guidelines when working with tables.

- Always write a `caption` that names what the table contains, such as "Open support tickets," which identifies its purpose.
- Match each column `key` to a field present in every row. A key with no matching field renders as an empty cell, except a `boolean` column renders its unchecked icon.
- Right-align numeric columns with `align: "right"` so decimal points line up, and reserve `center` for short categorical values.
- Use `pagination` and `isStickyHeader` on long data sets, so the table stays scannable rather than overwhelming the surface.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared Table Styles

These settings apply to all table variants.

- Typography > Font > Sans - font

## Limitations

Note any limitations that apply to this component.

### Agentforce

At 480px or narrower, the table switches to cards and ignores pagination.

### ChatGPT

At 480px or narrower, the table switches to cards and ignores pagination.

### Claude

At 480px or narrower, the table switches to cards and ignores pagination.

### MS Teams

- Only the first eight columns are rendered; columns beyond the eighth are dropped.
- A card that contains a table renders at the full message width, and so does every other component in that card. Teams has no horizontal scroll for tables.
- The `caption` text isn't associated with the table for screen readers.
- The `sort` property produces a static, pre-sorted table with a directional arrow, not interactive sorting.
- The `pagination`, `isStickyHeader`, and `size` properties aren't supported.
- On a `link` column, table icons can't be embedded inside link text on Teams. When you include an icon, the link renders with the text and icon as separate elements in the same row. Screen readers announce both elements, which can seem repetitive. This behavior keeps both the text and icon interactive.
- Icon-only links render as an icon alone. Both text and icon-only links use the Fluent `Open` glyph. Other icon styles, such as the diagonal `ArrowUpRight`-style, fall back to a default placeholder.

### Slackbot

At 480px or narrower, the table switches to cards and ignores pagination.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Table](https://www.headlessexperiencelayer.com/#components/table)
