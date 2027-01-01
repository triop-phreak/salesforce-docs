---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44fa0cd2329162630ead7568a63ab6a2f3f1176bf31c0343be5d1b156284b0dd
title: Supported Data Types and Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/reference_decision_table_data_type_operator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_data_type_operator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42a3f923c0d3925ac024e65d7350e2bb6a24a7c1654017916d3bc20b4786daa3
description: Decision tables support specific field types as inputs and outputs. A field’s data type determines the operators that are available for it.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Supported Data Types and Operators

Decision tables support specific field types as inputs and outputs. A field’s data type determines the operators that are available for it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

These data types and operators are supported.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3470e73">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3470e76">Supported Operators</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Text</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Matches</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Number</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">AutoNumber</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Matches</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Percentage</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Date</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Checkbox</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Picklist</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Matches</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Picklist (Multi-Select)</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Exists In</li>

                <li>Does Not Exist In</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Lookup</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Master Detail</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">Email</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Matches</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e73 ">URL</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d3470e76 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Matches</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## What Do the Operators Check?

 
| Operator | Checks whether the input value ... |
| --- | --- |
| Does Not Exist In | Doesn’t exist in the value of each rule’s corresponding multi-select picklist field. |
| Equals | Equals the value of each rule’s corresponding field. |
| Exists In | Exists in the value of each rule’s corresponding multi-select picklist field. |
| Greater or Equal | Is greater than or equal to the value of each rule’s corresponding field. |
| Greater Than | Is greater than the value of each rule’s corresponding field. |
| Less or Equal | Is less than or equal to the value of each rule’s corresponding field. |
| Less Than | Is less than the value of each rule’s corresponding field. |
| Matches | Is a substring of the value of each rule’s corresponding field. |
| Not Equals | Doesn’t equal the value of each rule’s corresponding field. |