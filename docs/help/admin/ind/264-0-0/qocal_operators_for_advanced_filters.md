---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e273eb67ff73ec3db612d47c15874adf5e4fe318420060779850f31c089fd63
title: Advanced Filter Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_operators_for_advanced_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_operators_for_advanced_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8773cd743dcf7e51220716f94aa71cc8fae1d6166a553a8015688c3ef5560790
description: Select an operator to define how the system evaluates field values. Available operators vary by the field's data type.
products:
  - Revenue Cloud
release: "264"
---
# Advanced Filter Operators

Select an operator to define how the system evaluates field values. Available operators vary by the field's data type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105717e36">data type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105717e39">supported operators</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="data type" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e36 ">Text (String, Email, Phone, URL)</td>

          <td data-label="supported operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e39 ">
            <ul>
              <li>Equals</li>

              <li>Not Equal</li>

              <li>Less Than</li>

              <li>Greater Than</li>

              <li>Less Or Equal</li>

              <li>Greater Or Equal</li>

              <li>Contains</li>

              <li>Not Contain</li>

              <li>Starts With</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="data type" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e36 ">Numeric (Number, Currency, Percent)</td>

          <td data-label="supported operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e39 ">
            <ul>
              <li>Equals</li>

              <li>Not Equal</li>

              <li>Less Than</li>

              <li>Greater Than</li>

              <li>Less Or Equal</li>

              <li>Greater Or Equal</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="data type" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e36 ">Date &amp; Time</td>

          <td data-label="supported operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e39 ">
            <ul>
              <li>Equals</li>

              <li>Not Equal</li>

              <li>Less Than</li>

              <li>Greater Than</li>

              <li>Less Or Equal</li>

              <li>Greater Or Equal</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="data type" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e36 ">Picklist</td>

          <td data-label="supported operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e39 ">Includes</td>

        </tr>
        <tr class="">
          <td data-label="data type" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e36 ">Boolean</td>

          <td data-label="supported operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d105717e39 ">Equals or Not Equal</td>

        </tr>
      </tbody>
    </table>