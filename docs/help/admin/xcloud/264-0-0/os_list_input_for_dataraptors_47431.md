---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3383c766dd6f230720544ec7397da259927ece0563aec6acb1643570eb703b0e
title: Transforming Lists with Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_list_input_for_dataraptors_47431.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_list_input_for_dataraptors_47431.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ce468fc41d726f22e2ee657511878fe49185b8fe8f7bed595600bbd67e14241
description: Data Mappers can perform list transformations. For mapping input to output, Data Mappers require a list input in which every value is paired with a key.
products:
  - Omnistudio
release: "264"
---
# Transforming Lists with Data Mappers

Data Mappers can perform list transformations. For mapping input to output, Data Mappers require a list input in which every value is paired with a key.

For example, the following lists are valid, and each can be converted to the other.

List 1:

```
{
 "Oldest": "Huey",
 "Middle": "Dewey",
 "Youngest": "Louie"
}
```

List 2:

```
{
    "Nephews": [
        {
            "Name": "Huey"
        },
        {
            "Name": "Dewey"
        },
        {
            "Name": "Louie"
        }
    ]
}
```

List 1 lacks a JSON node for the list as a whole, and each value has a different key. List 2 has its own JSON node, and each list item has the same key.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Loop Block components in Integration Procedures require input that is structured like List 2. The list-item key itself can contain key-value pairs. For examples, see [Work with Data and Lists](https://help.salesforce.com/s/articleView?id=xcloud.os_ips_work_with_data_and_lists.htm&release=264.0.0&type=5 "Use Integration Procedures to read, write, and transform complex, hierarchical data from Salesforce objects and other sources. Use actions to work with data, and blocks to process it.").

To convert List 1 to List 2, use the following mappings on the Transforms tab of a Data Mapper Transform. The `|1`, `|2`, and `|3` are list position indexes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51829e75">
            <p style="margin-bottom:0;">Input JSON Path</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51829e81">
            <p style="margin-bottom:0;">Output JSON Path</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e75 ">
            <p style="margin-bottom:0;">Oldest</p>
          </td>

          <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e81 ">
            <p style="margin-bottom:0;">Nephews|1:Name</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e75 ">
            <p style="margin-bottom:0;">Middle</p>
          </td>

          <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e81 ">
            <p style="margin-bottom:0;">Nephews|2:Name</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e75 ">
            <p style="margin-bottom:0;">Youngest</p>
          </td>

          <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e81 ">
            <p style="margin-bottom:0;">Nephews|3:Name</p>
          </td>

        </tr>
      </tbody>
    </table>

To convert List 2 to List 1, use the reverse mappings.

In the following list, values don't have keys.

List 3:

```
{
  "Nephews": [
    "Huey",
    "Dewey",
    "Louie"
  ]
}
```

You can convert List 1 to List 3 using the following mappings:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51829e165">
            <p style="margin-bottom:0;">Input JSON Path</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51829e171">
            <p style="margin-bottom:0;">Output JSON Path</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e165 ">
            <p style="margin-bottom:0;">Oldest</p>
          </td>

          <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e171 ">
            <p style="margin-bottom:0;">Nephews|1</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e165 ">
            <p style="margin-bottom:0;">Middle</p>
          </td>

          <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e171 ">
            <p style="margin-bottom:0;">Nephews|2</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e165 ">
            <p style="margin-bottom:0;">Youngest</p>
          </td>

          <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d51829e171 ">
            <p style="margin-bottom:0;">Nephews|3</p>
          </td>

        </tr>
      </tbody>
    </table>

However, you can't convert List 3 to either List 1 or List 2.

To convert List 2 to List 3, and to perform such conversions of lists of any length, see [Convert a List of Objects to a List of Values](https://help.salesforce.com/s/articleView?id=xcloud.os_convert_a_list_of_objects_to_a_list_of_values_46859.htm&release=264.0.0&type=5 "You can convert a list of JSON objects (key-value pairs in braces) to a list of single values, regardless of the length of the list. The trick is to use a formula to remove the second level of the hierarchy.").

If each object of a list has a different key, Data Mapper Transform creates a single map with combined key and value pairs from that list, and ignores any empty values. Here’s an example for products for an ecommerce website:

```json
{
    "Cleaning products": [
        {
            "Name": "WonderProduct"
            "Property": ""
        },
        {
            "Name": ""
            "Property": "Fast-acting"
        },
        {
            "Scent": "Lavender"
        }
    ]
}
```

Transformed output list:

```json
{
    "Cleaning products": [
        {
            "Name": "WonderProduct"
            "Property": "Fast-acting"
            "Scent": ":Lavender"
        }
    ]
}
```

For more that you can do with lists, see:

- AVG, FILTER, IF, LIST, LISTMERGE, LISTMERGEPRIMARY, LISTSIZE, MAX, MIN, SORTBY, and SUM functions in the [Supported Data Mapper and Integration Procedure Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_functions.htm&release=264.0.0&type=5 "Use functions to evaluate and manipulate data in formulas for Omnistudio Data Mappers and Integration Procedures. For example, functions can perform conditional operations that take different actions depending on the values you pass them. They can invoke queries and other functions, and they can operate on numbers, dates and times, strings, lists and arrays, and JSON objects.")
- [Work with Data and Lists](https://help.salesforce.com/s/articleView?id=xcloud.os_ips_work_with_data_and_lists.htm&release=264.0.0&type=5 "Use Integration Procedures to read, write, and transform complex, hierarchical data from Salesforce objects and other sources. Use actions to work with data, and blocks to process it.") in Integration Procedures
- [List Action for Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_list_action_for_integration_procedures_53568.htm&release=264.0.0&type=5 "The List Action merges multiple lists by matching values of specified list item JSON nodes. A basic merge matches node names exactly. An advanced merge matches nodes that have different names or reside at different levels in the incoming lists.") in Integration Procedures
- [Integration Procedure Action for Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_action_for_integration_procedures_53279.htm&release=264.0.0&type=5 "The Integration Procedure Action runs a subordinate Integration Procedure.") in Integration Procedures (the example transforms a list)

## Expected Behavior for Array Inputs

When a list input (array) is mapped to an output that is expected to be a single object (non-array), the Data Mapper Transform automatically flattens the array or merges the objects based on the number of records in the input array.

- If the list input array has two records, the Data Mapper Transform flattens the array and attempts to merge the records into a single JSON object in the output. The output node is a single object `{}` instead of an array `[]`.
    
    Example input:
    
    ```
    {
    "In": [
      { "field1": "data1" },
      { "field2": "data2" }
     ]
    }
    ```
    
    Example output:
    
    ```
    {
     "Out": {
      "field1": "data1",
      "field2": "data2"
     }
    }
    ```
- If the input array contains more than two records (multiple objects), the Data Mapper Transform retains the array structure and does not flatten the records. The array is returned in the output as-is.
    
    Example input:
    
    ```
    {
     "In": [
      { "field1": "data1" },
      { "field2": "data2" },
      { "field3": "data3" }
     ]
    }
    ```
    
    Example output:
    
    ```
    {
     "Out": [
      { "field1": "data1" },
      { "field2": "data2" },
      { "field3": "data3" }
     ]
    }
    ```