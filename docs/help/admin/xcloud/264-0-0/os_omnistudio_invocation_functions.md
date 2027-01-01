---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46e05c66f50fd7029d00ec2797212b039e8d9954ee8eb2b66040e349aa5c0887
title: Omnistudio Invocation Functions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_invocation_functions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_invocation_functions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48796faeeead8a2c28eadcc6166984df0e006219186072107eff338775cc506d
description: Functions that invoke or are related to invoking other functions and operations.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Invocation Functions

Functions that invoke or are related to invoking other functions and operations.

- **[Omnistudio COUNTQUERY Function](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_invocation_functions.htm&release=264.0.0&type=5)**  
    Executes a SOQL query and returns the number of matching rows.
- **[Omnistudio FUNCTION Function](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_invocation_functions.htm&release=264.0.0&type=5)**  
    Executes a custom function defined as a method of an Apex class.
- **[Omnistudio GENERATEGLOBALKEY Function](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_invocation_functions.htm&release=264.0.0&type=5)**  
    Generates a global key for use as an Id in a data pack.
- **[Omnistudio QUERY Function](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_invocation_functions.htm&release=264.0.0&type=5)**  
    Executes a SOQL query and returns a JSON list of results.
- **[Omnistudio GLOBALAUTONUMBER Function](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_invocation_functions.htm&release=264.0.0&type=5)**  
    Generates a unique number as per the configurations you define through the Omni Global Auto Number page.

## Omnistudio COUNTQUERY Function

Executes a SOQL query and returns the number of matching rows.

Pass a single SOQL query to the function. The query can retrieve data from only a single column (a single field).

### Signature

`COUNTQUERY(query)`

### Return Value

Integer

### Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e145">
                  <p style="margin-bottom:0;">Parameter</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e151">
                  <p style="margin-bottom:0;">Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e157">
                  <p style="margin-bottom:0;">Necessity</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e163">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e145 ">
                  <p style="margin-bottom:0;"><code><var>query</var></code></p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e151 ">
                  <p style="margin-bottom:0;">SOQL Query</p>
                </td>

                <td data-label="Necessity" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e157 ">
                  <p style="margin-bottom:0;">Required</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e163 ">
                  <p style="margin-bottom:0;">A string that contains a valid SOQL query. In the <code>WHERE</code> clause,
                    you can pass a string directly or use <code>'{0}'</code> to refer to an additional
                    value passed as a string, a JSON key, or an expression.</p>
                </td>

              </tr>
            </tbody>
          </table>

![Count Query Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

Count Query Example

Sample Account object data from database:

```
{
  "Account Name": "Acme Shipping",
  "Account Number": "CD451796",
  "Billing State": "GA",
  "Billing Zip": 27215
},
{
  "Account Name": "GenePoint",
  "Account Number": "CC978213",
  "Billing State": "CA",
  "Billing Zip": 94043
},
{
  "Account Name": "Edge Communications",
  "Account Number": "CD451796",
  "Billing State": "TX",
  "Billing Zip": 78767
},
{
  "Account Name": "Express Logistics",
  "Account Number": "CD736025",
  "Billing State": "MO",
  "Billing Zip": 63101
},
{
  "Account Name": "Pyramid Construction",
  "Account Number": "CD112262",
  "Billing State": "CA",
  "Billing Zip": 94087
}
```

Sample data:

```
"InputStateWest": "CA",
"InputStateEast": "PA"
```

Formula: `COUNTQUERY("SELECT Name FROM Account WHERE BillingState = 'CA'")`

Formula: `QUERY("SELECT Name FROM Account WHERE BillingState LIKE '{0}'", %InputStateWest%)`

Return value: `2`

Formula: `QUERY("SELECT Name FROM Account WHERE BillingState = 'PA'")`

Formula: `QUERY("SELECT Name FROM Account WHERE BillingState LIKE '{0}'", %InputStateEast%)`

Return value: `0`

## Omnistudio FUNCTION Function

Executes a custom function defined as a method of an Apex class.

See [Sample Apex Code for Custom Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_sample_apex_code_for_custom_functions.htm&release=264.0.0&type=5 "Develop Apex classes to implement custom functions for use with Omnistudio Data Mappers and Integration Procedures. A sample Apex class implements three methods that can be called as custom functions in Omnistudio formulas. The class includes code that passes a list to a custom function.") for an Apex class that defines the custom functions shown in the examples.

### Signature

`FUNCTION(class, method, input...)`

### Return Value

Any data type

### Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e340">
                  <p style="margin-bottom:0;">Parameter</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e346">
                  <p style="margin-bottom:0;">Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e352">
                  <p style="margin-bottom:0;">Necessity</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e358">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e340 ">
                  <p style="margin-bottom:0;"><code><var>class</var></code></p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e346 ">
                  <p style="margin-bottom:0;">String</p>
                </td>

                <td data-label="Necessity" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e352 ">
                  <p style="margin-bottom:0;">Required</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e358 ">
                  <p style="margin-bottom:0;">The name of the Apex class that defines the custom function to be called. The class
                    must define the named <code>method</code> and must implement the <code>Callable</code>
                    interface.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e340 ">
                  <p style="margin-bottom:0;"><code><var>method</var></code></p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e346 ">
                  <p style="margin-bottom:0;">String</p>
                </td>

                <td data-label="Necessity" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e352 ">
                  <p style="margin-bottom:0;">Required</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e358 ">
                  <p style="margin-bottom:0;">The name of the Apex method that defines the custom function to be called. The method must
                    be defined in the named <code>class</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e340 ">
                  <p style="margin-bottom:0;"><code><var>input</var>...</code></p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e346 ">
                  <p style="margin-bottom:0;">Any date type</p>
                </td>

                <td data-label="Necessity" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e352 ">
                  <p style="margin-bottom:0;">Required</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e358 ">
                  <p style="margin-bottom:0;">A comma-separated list of one or more values to be passed as input to the custom function.
                    To pass a list or a JSON array as an input value, use the <code>LIST</code> function to
                    pass a JSON list (an anonymous array).</p>
                </td>

              </tr>
            </tbody>
          </table>

![The convert Custom Function Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

The convert Custom Function Example

Sample data:

```
"InputList": [
  "abc",
  "def",
  "ghi"
],
"ListKey": "Item"
```

Formula: `FUNCTION('MyCustomFunctions', 'convert', LIST(%InputList%), %ListKey%)`

Formula: `FUNCTION('MyCustomFunctions', 'convert', LIST(InputList), ListKey)`

Formula: `FUNCTION('MyCustomFunctions', 'convert', LIST("abc", "def", "ghi"), 'Item')`

Return value:

```
[
  {
    "Item": "abc"
  },
  {
    "Item": "def"
  },
  {
    "Item": "ghi"
  }
]
```

![The replace Custom Function Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

The replace Custom Function Example

Sample data:

```
"InputString": "my-input-string",
"ToReplace": "-",
"ReplaceWith": "_"
```

Formula: `FUNCTION('MyCustomFunctions', 'replace', %InputString%, %ToReplace%, %ReplaceWith%)`

Formula: `FUNCTION('MyCustomFunctions', 'replace', InputString, ToReplace, ReplaceWith)`

Formula: `FUNCTION('MyCustomFunctions', 'replace', "my-input-string", "-", "_")`

Return value: `"my_input_string"`

![The formatPhoneNumber Custom Function Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

The formatPhoneNumber Custom Function Example

Sample data: `"Phone": 1234567890`

Formula: `FUNCTION('MyCustomFunctions', 'formatPhoneNumber', %Phone%)`

Formula: `FUNCTION('MyCustomFunctions', 'formatPhoneNumber', Phone)`

Formula: `FUNCTION('MyCustomFunctions', 'formatPhoneNumber', 1234567890)`

Formula: `FUNCTION('MyCustomFunctions', 'formatPhoneNumber', "1234567890")`

Return value: `"(123) 456-7890"`

## Omnistudio GENERATEGLOBALKEY Function

Generates a global key for use as an Id in a data pack.

### Signature

`GENERATEGLOBALKEY(prefix)`

### Return Value

String

### Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e635">
                  <p style="margin-bottom:0;">Parameter</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e641">
                  <p style="margin-bottom:0;">Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e647">
                  <p style="margin-bottom:0;">Necessity</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e653">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e635 ">
                  <p style="margin-bottom:0;"><code><var>prefix</var></code></p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e641 ">
                  <p style="margin-bottom:0;">String</p>
                </td>

                <td data-label="Necessity" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e647 ">
                  <p style="margin-bottom:0;">Optional</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e653 ">
                  <p style="margin-bottom:0;">A string to be prepended to the global key that the function returns. The function
                    inserts a <code>-</code> (hyphen) between the prefix and the global key.</p>
                </td>

              </tr>
            </tbody>
          </table>

![No Prefix Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

No Prefix Example

Formula: `GENERATEGLOBALKEY()`

Return value: `"15c4ec2d-be7a-4f54-b342-652fdf159f30"`

![Prefix Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

Prefix Example

Formula: `GENERATEGLOBALKEY("SUB")`

Return value: `"SUB-f72bd2ca-a03b-48e3-af30-485efb4fa4d9"`

## Omnistudio QUERY Function

Executes a SOQL query and returns a JSON list of results.

Pass a single SOQL query to the function. The query can retrieve data from only a single column (a single field).

To get the size of the JSON list that's returned, first use the `ISBLANK` function to test for an empty list. If the list is not empty, use the `LISTSIZE` function to return its size. Call the functions in separate Set Values actions or Data Mapper functions. (The `COUNTQUERY` function returns the number of matching rows from a query.)

### Signature

`QUERY(query)`

### Return Value

JSON list

### Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e810">
                  <p style="margin-bottom:0;">Parameter</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e816">
                  <p style="margin-bottom:0;">Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e822">
                  <p style="margin-bottom:0;">Necessity</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e828">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e810 ">
                  <p style="margin-bottom:0;"><code><var>query</var></code></p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e816 ">
                  <p style="margin-bottom:0;">SOQL Query</p>
                </td>

                <td data-label="Necessity" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e822 ">
                  <p style="margin-bottom:0;">Required</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e828 ">
                  <p style="margin-bottom:0;">A string that contains a valid SOQL query. In the <code>WHERE</code> clause,
                    you can pass a string directly or use <code>'{0}'</code> to refer to an additional
                    value passed as a string, a JSON key, or an expression.</p>
                </td>

              </tr>
            </tbody>
          </table>

![Query with Results Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

Query with Results Example

Sample Account object data from database:

```
{
  "Account Name": "Acme Shipping",
  "Account Number": "CD451796",
  "Billing State": "GA",
  "Billing Zip": 27215
},
{
  "Account Name": "GenePoint",
  "Account Number": "CC978213",
  "Billing State": "CA",
  "Billing Zip": 94043
},
{
  "Account Name": "Edge Communications",
  "Account Number": "CD451796",
  "Billing State": "TX",
  "Billing Zip": 78767
},
{
  "Account Name": "Express Logistics",
  "Account Number": "CD736025",
  "Billing State": "MO",
  "Billing Zip": 63101
},
{
  "Account Name": "Pyramid Construction",
  "Account Number": "CD112262",
  "Billing State": "CA",
  "Billing Zip": 94087
}
```

Sample data:

```
"InputStateWest": "CA",
"InputStateEast": "PA"
```

Formula: `QUERY("SELECT Name FROM Account WHERE BillingState = 'CA'")`

Formula: `QUERY("SELECT Name FROM Account WHERE BillingState LIKE '{0}'", %InputStateWest%)`

Return value: `[ "GenePoint", "Pyramid Construction" ]`

Formula: `LISTSIZE(QueryResult)`

Return value: `2`

![Query with No Results Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

Query with No Results Example

Formula: `QUERY("SELECT Name FROM Account WHERE BillingState = 'PA'")`

Formula: `QUERY("SELECT Name FROM Account WHERE BillingState LIKE '{0}'", %InputStateEast%)`

Return value: `{}`

Formula: `LISTSIZE(QueryResult)`

Return value: `1`

Formula: `IF(ISBLANK(QueryResult), 0, LISTSIZE(QueryResult))`

Return value: `0`

![Query with Count Query Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

Query with Count Query Example

Formula:

```
IF(COUNTQUERY("SELECT Name FROM Account WHERE BillingState = 'CA'"),
  LIST(QUERY("SELECT Name FROM Account WHERE BillingState = 'CA'")),
  0)
```

Return value: `[ "GenePoint", "Pyramid Construction" ]`

Formula:

```
IF(COUNTQUERY("SELECT Name FROM Account WHERE BillingState = 'PA'"),
  LIST(QUERY("SELECT Name FROM Account WHERE BillingState = 'PA'")),
  0)
```

Return value: `0`

## Omnistudio GLOBALAUTONUMBER Function

Generates a unique number as per the configurations you define through the Omni Global Auto Number page.

For more information on defining your own numbering system, see [Set Up Omni Global Auto Numbers](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_set_up_ogan.htm&release=264.0.0&type=5 "Use Omni Global Auto Number to create a custom numbering system that applies to specific information such as versions, years, and product codes.").

### Signature

`GLOBALAUTONUMBER("GlobalAutoNumber"), GLOBALAUTONUMBER("Name")`

### Return Value

String

### Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e1069">
                  <p style="margin-bottom:0;">Parameter</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e1075">
                  <p style="margin-bottom:0;">Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e1081">
                  <p style="margin-bottom:0;">Necessity</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78721e1087">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e1069 ">
                  <p style="margin-bottom:0;"><code><var>GlobalAutoNumber</var></code></p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e1075 ">
                  <p style="margin-bottom:0;">String</p>
                </td>

                <td data-label="Necessity" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e1081 ">
                  <p style="margin-bottom:0;">Optional</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78721e1087 ">
                  <p style="margin-bottom:0;">A global auto number name, which you created on the Omni Global Auto Number page. When
                    you call this function without any value as an input, the value
                    <code>GlobalAutoNumber</code> is automatically set. If there’s data associated with
                    the name, the function generates a number as per this data. If not, an error is thrown.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>

![No Name Specified Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

No Name Specified Example

Formula: `GLOBALAUTONUMBER()`

Return value: `"OS-12345"`

![Example with the Name "Loan Application Number" ](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

Example with the Name "Loan Application Number"

Formula: `GLOBALAUTONUMBER("Loan Application Number")`

Return value: `"LI-6298525"`