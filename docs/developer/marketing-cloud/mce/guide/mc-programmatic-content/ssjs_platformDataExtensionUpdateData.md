---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 589d31c4a92b25a6219997534303c7a5cf2cd811dddf16f154abf67ea1c2b347
title: Platform.Function.UpdateData()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDataExtensionUpdateData.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionUpdateData.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e33cd67f734da27183e28e8232071ceb593b544be5eec576377e3d10de0b7f2
products:
  - Marketing Cloud Engagement
---
# Platform.Function.UpdateData()

Updates data in a data extension and returns the number of rows updated.

Use this function in CloudPages, landing pages, microsites, and SMS messages in MobileConnect. To update rows in a data extension in an email, use the [Platform.Function.UpdateDE()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionUpdateDE.md) function.

## Syntax

`Platform.Function.UpdateData(1, 2, 3, 4, 5)`

## Properties

| Ordinal | Type   | Description                                                                                                                            |
| ------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `1`     | String | Required. The name of the data extension that contains the data to update. Specify only the name, not the external key or CustomerKey. |
| `2`     | Array  | Required. An array that contains the column names to search for a matching value.                                                      |
| `3`     | Array  | Required. An array that contains the values to filter on.                                                                              |
| `4`     | Array  | Required. An array that contains the names of the columns to update.                                                                   |
| `5`     | Array  | Required. An array that contains the new values for the specified columns.                                                             |

Ordinals 2–5 must be arrays, and each array must contain at least one item. The arrays for ordinals 2 and 3 must contain the same number of items, and the arrays for ordinals 4 and 5 must contain the same number of items. Passing a single column name or value instead of an array causes an error. To work with a single column or value, wrap it in a one-element array.

## Usage

To use the function, first pass it the name of the data extension that contains the data you want to update. Next, pass it an array of the columns to search to find the row that you want to update and an array that includes the values that identify the row to update. Finally, pass it an array that contains the names of the columns that you want to update the data in and an array that contains the updated values for those columns. Each array must contain at least one item. The arrays for ordinals 2 and 3 must contain the same number of items, and the arrays for ordinals 4 and 5 must contain the same number of items.

### Updating a Single Value

In this example, a data extension called "Flights" contains the data in this table.

| FlightId | Origin | Dest | Price | PerBagSurcharge |
| -------- | ------ | ---- | ----- | --------------- |
| 1        | IND    | NYC  | 100   |                 |
| 2        | IND    | LAX  | 200   |                 |
| 3        | IND    | SEA  | 500   | 25              |
| 4        | ORD    | SEA  | 525   | 10              |
| 5        | ORD    | LAX  | 400   |                 |
| 6        | SEA    | SAN  | 300   |                 |
| 7        | SEA    | ATL  |       | 10              |
| 8        | ATL    | AUS  | 350   | 10              |
| 9        | STL    | KCA  |       | 5               |
| 10       | IND    | ATL  | 125   |                 |

To update the `Price` value for `FlightId` 10, use this function.

```js
<script runat="server">
  Platform.Load("core", "1");
  try {
    var result = Platform.Function.UpdateData("Flights",
      ["FlightId"],
      [10],
      ["Price"],
      ["316"]);
    Write(Stringify(result));
  } catch(e) {
    Write(Stringify(e));
  };
</script>
```

The function returns `1`, which means that it updated one row. The data extension now contains this data.

| FlightId | Origin | Dest | Price | PerBagSurcharge |
| -------- | ------ | ---- | ----- | --------------- |
| 1        | IND    | NYC  | 100   |                 |
| 2        | IND    | LAX  | 200   |                 |
| 3        | IND    | SEA  | 500   | 25              |
| 4        | ORD    | SEA  | 525   | 10              |
| 5        | ORD    | LAX  | 400   |                 |
| 6        | SEA    | SAN  | 300   |                 |
| 7        | SEA    | ATL  |       | 10              |
| 8        | ATL    | AUS  | 350   | 10              |
| 9        | STL    | KCA  |       | 5               |
| 10       | IND    | ATL  | 316   |                 |

### Updating Multiple Values in One Row

You can update more than one column in a single row in one operation. To update multiple columns, include each column name in the array for ordinal 4 and its new value in the array for ordinal 5.

This example uses a data extension called "Flights2" that contains the data in this table.

| FlightId | Origin | Dest | Price | PerBagSurcharge |
| -------- | ------ | ---- | ----- | --------------- |
| 1        | IND    | NYC  | 100   |                 |
| 2        | IND    | LAX  | 200   |                 |
| 3        | IND    | SEA  | 500   | 25              |

Use this code to update the `Dest`, `Price`, and `PerBagSurcharge` fields for `FlightId` 1.

```js
<script runat="server">
  Platform.Load("core", "1");
  try {
    var result = Platform.Function.UpdateData("Flights2",
      ["FlightId","Origin","Dest"],
      [1, "IND", "NYC"],
      ["Dest", "Price", "PerBagSurcharge"],
      ["JFK", 75, 10]);
    Write(Stringify(result));
  } catch(e) {
    Write(Stringify(e));
  };
</script>
```

The function returns `1`, which means that it updated one row. The data extension now contains this data.

| FlightId | Origin | Dest | Price | PerBagSurcharge |
| -------- | ------ | ---- | ----- | --------------- |
| 1        | IND    | JFK  | 75    | 10              |
| 2        | IND    | LAX  | 200   |                 |
| 3        | IND    | SEA  | 500   | 25              |
