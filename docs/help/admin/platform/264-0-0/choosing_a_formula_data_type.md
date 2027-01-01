---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2b631295d3a31d7260294ab499e2912885aaf98aed3dae8ab2b531738d13979
title: Formula Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/choosing_a_formula_data_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.choosing_a_formula_data_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94330e9333689b6da7ddc57d9a203939e83631d393d142ffc7d939776e452b86
description: The data type of a formula determines the type of data you expect returned from your formula.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Formula Data Types

The data type of a formula determines the type of data you expect returned from your formula.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:24%">
        <col style="width:76%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180109e36">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180109e39">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e36 ">
            <strong>Checkbox</strong>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e39 ">
            <span id="choosing_a_formula_data_type__rn_184_checkbox_def"><a name="choosing_a_formula_data_type__rn_184_checkbox_def"><!-- --></a>Returns a true or false value. The field appears as a
              checkbox in record detail pages and reports. Use <code>True</code>
              for checked values and <code>False</code> for unchecked
              values.</span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e36 ">
            <strong>Currency</strong>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e39 ">
            <p>Returns a number in currency format of up to 18 digits with a currency sign.
            </p>
            <p style="margin-bottom:0;">Salesforce uses the round-half-up tie-breaking rule for currency fields. For example,
              23.5 becomes 24, 22.5 becomes 23, −22.5 becomes −23, and −23.5 becomes
              −24.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e36 ">
            <strong>Date</strong>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e39 ">Returns data that represents a day on the calendar. The current date can be acquired by
            calling the built-in function <code>TODAY()</code> in a formula. This
            data type isn’t available for custom summary formulas in reports.</td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e36 ">
            <strong>Date/Time</strong>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e39 ">Returns data that represents a moment in time. A date/time field includes the date and
            also the time of day including hour, minutes, and seconds. You can insert the current date
            and time in a formula using the <code>NOW()</code> function. This
            data type isn’t available for custom summary formulas in reports.</td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e36 ">
            <strong>Number</strong>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e39 ">Returns a positive or negative integer or decimal of up to 18 digits. Salesforce uses
            the round half up tie-breaking rule for numbers in formula fields. For example, 12.345
            becomes 12.35 and −12.345 becomes −12.35.</td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e36 ">
            <strong>Percent</strong>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e39 ">Returns a number in percent format of up to 18 digits followed by a percent sign.
            Percent data is stored as a decimal divided by 100, which means that 90% is equal to
            0.90.</td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e36 ">
            <strong>Text</strong>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e39 ">Returns a string of up to 3900 characters. To display text in addition to the formula
            output, insert that text in quotes. Use the text data type for text, text area, URL, phone,
            email, address, and auto-number fields. <span id="choosing_a_formula_data_type__text_example"><a name="choosing_a_formula_data_type__text_example"><!-- --></a>This data type isn’t available
              for custom summary formulas in reports.</span> Text area isn’t a supported data type.</td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e36 ">
            <strong>Time</strong>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180109e39 ">
            <p>Returns data that represents a moment in time, without the date. A time field includes
              the time of day by hour, minutes, seconds, and milliseconds. You can insert the current time
              in a formula using the <code>TIMENOW()</code> function.</p>
            <p style="margin-bottom:0;">In formula
              expressions, use the international date format (ISO) for text arguments. For example, use
              TIMEVALUE("11:30:00.000") instead of TIMEVALUE("11:30 AM").</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Build a Formula Field](https://help.salesforce.com/s/articleView?id=platform.customize_formulas.htm&release=264.0.0&type=5 "Your custom formula fields require special attributes.")