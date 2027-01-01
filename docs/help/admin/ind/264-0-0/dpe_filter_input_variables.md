---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a072d52132c05dca08f55410897856d94398e1b0c6523c42bb01460535826ae
title: Supported Operators for Filter Input Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_filter_input_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_filter_input_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f55b51b25a0d64b928e0077d8df9ead1e1db1bd4a9c7f9fd911544ebe5698d1e
description: A filter input variable is defined as a JSON and the JSON represents a filter criteria with conditions and a condition logic. The conditions are based on fields and the data type of each field decides the operators that can be used in the condition. These are the list of operators that are supported for each field data type in filter input variables.
products:
  - Cross Cloud
release: "264"
---
# Supported Operators for Filter Input Variables

A filter input variable is defined as a JSON and the JSON represents a filter criteria with conditions and a condition logic. The conditions are based on fields and the data type of each field decides the operators that can be used in the condition. These are the list of operators that are supported for each field data type in filter input variables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14705e58">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14705e61">Supported Operators</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14705e58 ">Text</td>

          <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d14705e61 ">
            <ul>
              <li>Equals</li>

              <li>Not Equals</li>

              <li>GreaterThan</li>

              <li>GreaterThanOrEquals</li>

              <li>LessThan</li>

              <li>LessThanOrEquals</li>

              <li>StartsWith</li>

              <li>EndsWith</li>

              <li>Contains</li>

              <li>DoesNotContain</li>

              <li>IsNull</li>

              <li>IsNotNull</li>

              <li>In</li>

              <li>NotIn</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14705e58 ">Numeric</td>

          <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d14705e61 ">
            <ul>
              <li>Equals</li>

              <li>Not Equals</li>

              <li>GreaterThan</li>

              <li>GreaterThanOrEquals</li>

              <li>LessThan</li>

              <li>LessThanOrEquals</li>

              <li>IsNull</li>

              <li>IsNotNull</li>

              <li>In</li>

              <li>NotIn</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14705e58 ">Date</td>

          <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d14705e61 ">
            <ul>
              <li>Equals</li>

              <li>Not Equals</li>

              <li>GreaterThan</li>

              <li>GreaterThanOrEquals</li>

              <li>LessThan</li>

              <li>LessThanOrEquals</li>

              <li>IsNull</li>

              <li>IsNotNull</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14705e58 ">DateTime</td>

          <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d14705e61 ">
            <ul>
              <li>Equals</li>

              <li>Not Equals</li>

              <li>GreaterThan</li>

              <li>GreaterThanOrEquals</li>

              <li>LessThan</li>

              <li>LessThanOrEquals</li>

              <li>IsNull</li>

              <li>IsNotNull</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>