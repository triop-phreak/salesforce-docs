---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a542d037c63030a073219ac9409ef275235cf118ec189cbc7fe0116dc05bddce
title: DeleteData()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/data-extension/mc-ampscript-reference-data-extension-delete-data.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-data-extension/mc-ampscript-reference-data-extension-delete-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eed07dcbf8dad11a414a2fbd244c0a5c26e1c7154ab0eacfeec50307f2b7b98f
products:
  - Marketing Cloud Engagement
---
# DeleteData()

Deletes rows from a data extension, and returns the number of rows deleted.

You can use this function in landing pages, microsites, and SMS messages in Mobile Connect. Use the `DeleteDE()` function to delete rows from a data extension in an email.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>❌ No</td>
  </tr>
</table>

## Syntax

```
DeleteData(dataExt,
           columnName1, valueToDelete1,
           [columnName2, valueToDelete2 ...])
```

The `DeleteData()` function has three parameters:

- `dataExt` (string): Required. The name of the data extension that contains the data you want to delete.
- `columnName1` (string): Required. The name of the column to search for the data you want to delete.
- `valueToDelete1` (string): Required. The value that the function uses to determine which row to delete.

You can delete multiple rows in the same operation by appending column names and field values to the end of the function.

## Usage

To use the function, first pass it the name of the data extension that contains the data that you want to delete. Next, pass it the name of the column to search for the data that you want to delete. Finally, pass the value that identifies the row you want to delete.

### Deleting a Single Row

Imagine you have a Flights data extension that contains the data in this table.

| Origin | Dest | Price | PerBagSurcharge |
| ------ | ---- | ----- | --------------- |
| IND    | NYC  | 100   |                 |
| IND    | LAX  | 200   |                 |
| IND    | SEA  | 500   | 25              |

To delete the row in which the value in the Dest column is "LAX", use this function.

```
%%[
  DeleteData("Flights", "Dest", "LAX")
]%%
```

The function deletes the specified row, leaving this data in the data extension:

| Origin | Dest | Price | PerBagSurcharge |
| ------ | ---- | ----- | --------------- |
| IND    | NYC  | 100   |                 |
| IND    | SEA  | 500   | 25              |

The function returns `1`, indicating that it deleted one row.

### Deleting Multiple Rows

You can also use this function to delete multiple rows based on more than one set of criteria.

In this example, the Flights data extension from the earlier example has been expanded to include more data.

| Origin | Dest | Price | PerBagSurcharge |
| ------ | ---- | ----- | --------------- |
| IND    | NYC  | 100   |                 |
| IND    | LAX  | 200   |                 |
| IND    | SEA  | 500   | 25              |
| ORD    | SEA  | 525   | 10              |
| ORD    | LAX  | 400   |                 |
| SEA    | SAN  | 300   |                 |
| SEA    | ATL  |       | 10              |
| ATL    | AUS  | 350   | 10              |
| STL    | KCA  |       | 5               |
| STL    | ATL  | 200   |                 |

To delete the rows in which the value in either the Origin or the Dest column is "ATL", use this function.

```
%%[
  DeleteData("Flights", "Origin", "ATL", "Dest", "ATL")
]%%
```

The function deletes the specified rows, leaving this data in the data extension:

| Origin | Dest | Price | PerBagSurcharge |
| ------ | ---- | ----- | --------------- |
| IND    | NYC  | 100   |                 |
| IND    | LAX  | 200   |                 |
| IND    | SEA  | 500   | 25              |
| ORD    | SEA  | 525   | 10              |
| ORD    | LAX  | 400   |                 |
| SEA    | SAN  | 300   |                 |
| STL    | KCA  |       | 5               |

The function returns `3`, indicating that it deleted three rows.

## See Also

- [DeleteDE()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-data-extension/mc-ampscript-reference-data-extension-delete-de.md)
