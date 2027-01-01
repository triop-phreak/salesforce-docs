---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30685e587d57b905ae0e0762458a765c93705e35d6790286897ff804ab2f43c7
title: "Lookup Tables: When to Use Which"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lookup_tables_when_to_use_which.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lookup_tables_when_to_use_which.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89120978a8317e37fd9a33dea6241cff35f2bc549cfdb48e3db38287f66fcd62
description: Business Rules Engine has two types of lookup tables—decision matrices and decision tables. To help you decide which type to use for your business requirements, let’s look at the similarities and differences in them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Lookup Tables: When to Use Which

Business Rules Engine has two types of lookup tables—decision matrices and decision tables. To help you decide which type to use for your business requirements, let’s look at the similarities and differences in them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Decision matrices are exact-match based lookup tables that match your inputs to values in a row, and return the row’s output. Decision tables are complex lookup tables that match your inputs to values in multiple rows, if applicable, and return multiple matching outputs.

Lookup Table Features   
| Functionality | Decision Matrix | Decision Table |
| --- | --- | --- |
| Use sObjects and custom objects to create a lookup table | Not supported | Supported |
| Read rules from sObjects | Not supported | Supported |
| Use in flows | Supported | Supported |
| Have multiple rows with same input values, but different output values | Not supported | Supported |
| Update table data using a CSV file | Supported | Supported |
| Generate CSV file from table | Supported | Supported only for CSV-based Decision Tables |
| Edit table data directly | Supported | Supported only for CSV-based Decision Tables |
| Create, manage, and activate versions | Supported | Not supported |
| Look up a column using a single operator (equals to) | Supported | Supported |
| Look up a column using multiple operators (less than, more than, contains) | Not supported | Supported |
| Use row-level conditions. Example: If a table has three inputs columns, include a row-level condition that returns an output if row 1 and either row 2 or row 3 have matching values. | Not supported | Supported |

Let’s look at some use cases where you’d have to look up a table for values. Let’s also look at which lookup table type you can use for the specific use case.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22718e249">Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22718e252">Decision Matrix</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22718e255">Decision Table</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e249 ">Look up a table for an exact match of values or a range of values</td>

            <td data-label="Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e252 ">Supported</td>

            <td data-label="Decision Table" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e255 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e249 ">
              <p style="margin-bottom:0;">Look up a table that has versions grouped by a key. For example, a table with insurance
                premium rates, where each version has rates for a different state.</p>
            </td>

            <td data-label="Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e252 ">Supported</td>

            <td data-label="Decision Table" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e255 ">Not supported</td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e249 ">Look for an exact match of your input values in a table that has over 300 columns and
              over a million rows.</td>

            <td data-label="Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e252 ">Supported</td>

            <td data-label="Decision Table" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e255 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e249 ">Call a lookup table in an Omniscript.</td>

            <td data-label="Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e252 ">Supported</td>

            <td data-label="Decision Table" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e255 ">Not supported</td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e249 ">Look up exact values or ranges in table with less than 10 input columns and less than
              five output columns</td>

            <td data-label="Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e252 ">Supported</td>

            <td data-label="Decision Table" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e255 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e249 ">Look up a table using different operators for each input column. For example: less
              than, greater than, equals, not equals, or matches.</td>

            <td data-label="Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e252 ">Not supported</td>

            <td data-label="Decision Table" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e255 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e249 ">Use the data in sObjects or custom objects to perform a lookup and get the
              output.</td>

            <td data-label="Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e252 ">Not supported</td>

            <td data-label="Decision Table" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e255 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e249 ">Look up a column that supports picklist values.</td>

            <td data-label="Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e252 ">Not supported</td>

            <td data-label="Decision Table" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e255 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e249 ">Call a lookup table in a flow.</td>

            <td data-label="Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e252 ">Supported</td>

            <td data-label="Decision Table" class="slds-cell-wrap" style="vertical-align:top;" headers="d22718e255 ">Supported</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Create Standard Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.create_standard_decision_matrices_0.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&type=5&language=en_US)