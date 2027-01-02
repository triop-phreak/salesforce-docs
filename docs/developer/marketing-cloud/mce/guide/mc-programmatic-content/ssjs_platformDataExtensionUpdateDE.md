---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c9f8a59629a431b5a3442844059edcae749470aab0a6f680b78fcf5a1fd8172
title: Platform.Function.UpdateDE()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDataExtensionUpdateDE.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionUpdateDE.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37145ad2c8db42c00c60413bb6e1b4b0c5a52339e763fcda1e1ddbc197456e49
products:
  - Marketing Cloud Engagement
---
# Platform.Function.UpdateDE()

Updates data in a data extension. Use this function in emails, CloudPages, and landing pages.

This function returns `null` when zero, one, or several rows match. For a similar function that returns the number of rows updated, use [Platform.Function.UpdateData()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionUpdateData.md).

## Syntax

`Platform.Function.UpdateDE(1, 2, 3, 4, 5)`

## Properties

| Ordinal | Type   | Description                                                                                                                            |
| ------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `1`     | String | Required. The name of the data extension that contains the data to update. Specify only the name, not the external key or CustomerKey. |
| `2`     | Array  | Required. An array that contains the column names to search for a matching value.                                                      |
| `3`     | Array  | Required. An array that contains the values to filter on.                                                                              |
| `4`     | Array  | Required. An array that contains the names of the columns to update.                                                                   |
| `5`     | Array  | Required. An array that contains the new values for the specified columns.                                                             |

## Examples

To use the function, first pass it the name of the data extension that contains the data you want to update. Next, pass it an array of the columns to search to find the row that you want to update and an array that includes the values that identify the row to update. Then, pass it an array that contains the names of the columns that you want to update the data in and an array that contains the updated values for those columns. Each array must contain at least one item. The arrays for ordinals 2 and 3 must contain the same number of items, and the arrays for ordinals 4 and 5 must contain the same number of items.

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

This example updates the `Price` value for `FlightId` 10.

```js
<script runat="server">
  Platform.Load("core", "1");
  try {
    var result = Platform.Function.UpdateDE("Flights",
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

The function returns `null`. The data extension now contains this data.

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
    var result = Platform.Function.UpdateDE("Flights2",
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

The function returns `null`. The data extension now contains this data.

| FlightId | Origin | Dest | Price | PerBagSurcharge |
| -------- | ------ | ---- | ----- | --------------- |
| 1        | IND    | JFK  | 75    | 10              |
| 2        | IND    | LAX  | 200   |                 |
| 3        | IND    | SEA  | 500   | 25              |
