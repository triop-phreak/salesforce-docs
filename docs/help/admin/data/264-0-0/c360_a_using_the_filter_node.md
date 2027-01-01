---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca031980c8193d9d9585b2f392b07d9fa0f738c04d6cfaeb8dc3bc47ae7ce52c
title: Using the Filter Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_using_the_filter_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_filter_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642c9c32c76dd1154fd8408148e31cd51ed7d9acc2b4b303ec5ab7a13d95d02e
description: The filter node uses the selected operator and value to keep or remove data based on whether any or all of the specified conditions are met.
products:
  - Data 360
release: "264"
---
# Using the Filter Node

The filter node uses the selected operator and value to keep or remove data based on whether any or all of the specified conditions are met.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">equal</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns values that are equal to the specified value.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">not</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns values that are not equal to the specified value.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">is null</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns a null value when conditions are met.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">is not null</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns a not null value when conditions are met. For example, filtering a field
            to ensure that the value exists.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">less than</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns values that are less than the specified value.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">less than or equal to</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns values that are less than or equal to the specified value.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">greater than</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns values that are greater than the specified value.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">greater than or equal to</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns values that are greater than or equal to the specified value.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">is empty</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns empty values. For example, an empty string is a string with zero length.
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">contains</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Checks if the given value can be found in the results.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">does not contain</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Checks whether the specified value is not present in the results.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">contains regular expression</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Checks whether the specified matching string is present in the results.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">does not contain regular expression</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Checks whether the specified matching string is not present in the
            results.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Relative DateTime</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Expresses a date and/or time value that changes based on the current date and
              time. Intervals include: </p>
            <p>Last N Days, Hours, Minutes, and Seconds</p>
            <p style="margin-bottom:0;">Next N
              Days, Hours, Minutes, and Seconds </p>
          </td>

        </tr>
      </tbody>
    </table>