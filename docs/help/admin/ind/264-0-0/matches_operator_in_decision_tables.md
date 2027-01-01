---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a0f7fd617282700e578b62f816909b280e7c79479bd828daa294ce67883fb0e
title: Matches Operator in Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/matches_operator_in_decision_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.matches_operator_in_decision_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a666b4a271e06d8ac99e44b3971c61401c26423a49fd36b6ccd24ad83460cd36
description: Use the Matches operator to retrieve an output if the query value is an exact match or a subset of the decision table row value. The Matches operator is case-sensitive and applies only to input fields in the decision table.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Matches Operator in Decision Tables

Use the Matches operator to retrieve an output if the query value is an exact match or a subset of the decision table row value. The Matches operator is case-sensitive and applies only to input fields in the decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Here are some examples of how the Matches operator works for the data types that support the operator.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35819e72">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35819e75">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35819e78">EXAMPLE</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e72 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e75 ">Matches your input string to an entire value or a part of it in decision table
            cells and returns the output values of the rows that the cells belong to. The output
            is sorted by the sort order for the input columns that’s defined in the decision
            table.</td>

          <td data-label="EXAMPLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e78 ">
            <p>A decision table column is configured like this:</p>
            <ul>
              <li>Column: Applicant Code</li>
              <li>Data Type: Text</li>
              <li>Operator: Matches</li>
              <li>Sort Order: Ascending with Blank Values First</li>
            </ul>
            <p>The Applicant Code column has ABCDEXIJ, TMPUHBK, XYZABC, and NNABCOP as the row
              values. </p>
            <p><kbd>ABC</kbd> is passed as the input string for lookup. The
              table returns the output values for the matching input cells in ascending order
              starting with blank values, followed by ABCDEXIJ, NNABCOP, and XYZABC.</p>
            <p style="margin-bottom:0;">Here,
              ABCDEXIJ, XYZABC, and NNABCOP are considered as matching values because they contain
              the string ABC.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e72 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e75 ">Matches your input string to an entire value or a part of it in decision table cells and returns the output values of the rows that the cells belong to. The output is sorted by the sort order for the input columns that’s defined in the decision table.</td>

          <td data-label="EXAMPLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e78 ">
            <p>A decision table column is configured like this: </p>
            <ul>
              <li>Column: Job Title </li>

              <li>Data Type: Text </li>

              <li>Operator: Matches </li>

              <li>Sort Order: Ascending with Blank Values First </li>

            </ul>
            <p>The Job Title column includes the following row values: Senior Regional General
              Manager, General Manager, Regional General Manager, and Assistant General Manager.
            </p>
            <p>When <kbd>Regional General Manager</kbd> is passed as the input
              string for lookup with the Matches operator, the table returns the output values for
              the matching input cells in ascending order, starting with blank values. </p>
            <p style="margin-bottom:0;">The
              matching values are Regional General Manager and Senior Regional General Manager, as
              they contain the string "Regional General Manager."</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e72 ">AutoNumber</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e75 ">Matches your input number to an entire value or a part of a value in decision
            table cells and returns the output values of the rows that the cells belong to. The
            output is sorted by the sort order for the input columns that’s defined in the
            decision table.</td>

          <td data-label="EXAMPLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e78 ">
            <p>A decision table column is configured like this:</p>
            <ul>
              <li>Column: Serial Number</li>
              <li>Data Type: AutoNumber</li>
              <li>Operator: Matches</li>
              <li>Sort Order: Ascending with Blank Values First</li>
            </ul>
            <p>The Serial Number column has 10, 100, 101, 102, 103, 111, and 120 as the row
              values. </p>
            <p style="margin-bottom:0;"><kbd>10</kbd> is passed as the input value for lookup. The
              table returns the output values for the matching input rows in ascending order
              starting with blank values, followed by 10, 100, 101, 102, and 103. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e72 ">Email</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e75 ">Matches your input string to an entire email or a part of it in decision table
            cells and returns the output values for the rows that the cells belong to. The output
            is sorted by the sort order for the input columns that’s defined in the decision
            table.</td>

          <td data-label="EXAMPLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e78 ">
            <p>A decision table column is configured like this:</p>
            <ul>
              <li>Column: Contact Email</li>
              <li>Data Type: Email</li>
              <li>Operator: Matches</li>
              <li>Sort Order: Descending with Blank Values Last</li>
            </ul>
            <p>The Contact Email column has rose@salesforce.com, lily@salesforce.com,
              jasmine@salesforce.com, salesforce.support@salesforce.com, lily@example.com, and
              rosa@example.com as the row values. </p>
            <p style="margin-bottom:0;">The string, <kbd>sales</kbd>,
              is passed as the input value for lookup. The table returns the output values for the
              matching input rows in the order salesforce.support@salesforce.com,
              rose@salesforce.com, lily@salesforce.com, jasmine@salesforce.com, followed by output
              values for blank cells in the Contact Email column. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e72 ">URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e75 ">Matches your input string to an entire URL or a part of it in decision table
            cells, and returns the output values for the rows that the cells belong to. The output
            is sorted by the sort order for the input columns that’s defined in the decision
            table.</td>

          <td data-label="EXAMPLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e78 ">
            <p>A decision table column is configured like this:</p>
            <ul>
              <li>Column: Company Website</li>
              <li>Data Type: URL</li>
              <li>Operator: Matches</li>
              <li>Sort Order: Ascending with Blank Values Last</li>
            </ul>
            <p>The Company Website column has these row values: </p>
            <ul>
              <li>www.salesforce.com</li>
              <li>www.salesforce.org</li>
              <li>www.example.com/home</li>
              <li>www.example.org</li>
            </ul>
            <p style="margin-bottom:0;">The string, <kbd>org</kbd>, is passed as the input value for
              lookup. The table returns the output values for the matching input rows in this
              order starting with blank values: www.example.org/home and
              www.salesforce.org.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e72 ">Picklist</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e75 ">
            <p>Matches your input value to an entire value or a part of the value in decision
              table cells, and returns the output values for the rows that the cells belong to.
            </p>
            <p style="margin-bottom:0;">Output sort order doesn’t apply to columns of the Picklist data type.</p>
          </td>

          <td data-label="EXAMPLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d35819e78 ">
            <p>A decision table column is configured like this:</p>
            <ul>
              <li>Column: Status</li>
              <li>Data Type: Picklist</li>
              <li>Operator: Matches</li>
            </ul>
            <p>The Status column has Draft, Active, Draft, and Not Applicable as the row
              values.</p>
            <p style="margin-bottom:0;">The string, <kbd>Dra</kbd>, is passed as the input value
              for lookup. The table returns the output values for the rows whose Status column
              cells contain the term Dra and the rows where the cells in the Status column are
              blank.</p>
          </td>

        </tr>
      </tbody>
    </table>