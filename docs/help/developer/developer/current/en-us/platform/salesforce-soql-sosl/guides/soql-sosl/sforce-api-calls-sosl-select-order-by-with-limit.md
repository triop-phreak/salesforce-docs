---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c927ca3d8dcd41c78012fbd306a7dc4f62251070008b9908fa4d4de7bf65dd2
title: ORDER BY Clause
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-sosl-select-order-by-with-limit.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-sosl-select-order-by-with-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e2d6c06a7d21040e937dce22db431582e26d8b848d26214b25d99a573f73b45
products:
  - Salesforce Platform
---

# ORDER BY Clause

You can specify the order in which search results are returned from a SOSL query using the `ORDER BY` clause. You can also use the clause to display empty records at the beginning or end of the results.

Use one or more `ORDER BY` clauses in a SOSL statement.

## Syntax

```soql
ORDER BY fieldname [ASC | DESC] [NULLS [first | last]]

```


| Syntax                 | Description                                                                                                                      |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `ASC` or `DESC`        | Orders the results in ascending or descending order. The default is ascending. You can have more than one `ORDER BY` clause.     |
| `NULLS [first \| last]` | Orders null records at the beginning (NULLS FIRST) or end (NULLS LAST) of the results. By default, null values are sorted first. |




## Examples

This example orders the account names in ascending ID order.

```soql
FIND {MyName} RETURNING Account(Name, Id ORDER BY Id)
```

This example, which shows multiple `ORDER BY` clauses, orders contacts in ascending order by name and by account description.

```soql
FIND {MyContactName} RETURNING Contact(Name, Id ORDER BY Name), Account(Description, Id ORDER BY Description)
```

This search returns account records in descending alphabetical order by name, with accounts that have null names appearing last.

```soql
FIND {MyAccountName} IN NAME FIELDS RETURNING Account(Name, Id ORDER BY Name DESC NULLS last)

```

This search returns custom objects that contain "San Francisco" in any field and have geolocation or address fields with locations that are within 500 miles of the latitude and longitude coordinates 37 and 122, respectively. The results are sorted in descending order by the locations’ distance from the coordinates.

```soql
FIND {San Francisco} RETURNING My_Custom_Object__c (Name, Id WHERE DISTANCE(My_Location_Field__c,GEOLOCATION(37,122),'mi') < 500 ORDER BY DISTANCE(My_Location_Field__c,GEOLOCATION(37,122),'mi') DESC)
```

