---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d07269790be06ee5788dea918c506ede11dbc177d2cfc19d028d5660bf7dab3
title: Activation Filter Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_operators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af3da57547a7dde1218cfee27381fac58224ba0bf46b7862e2fc6b84517bc9c8
description: Use filter operators to refine the data payload sent to your activation targets. When defining activation filters, you can apply these operators to specific attributes to ensure only the most relevant data triggers an update in your downstream systems.
products:
  - Data 360
release: "264"
---
# Activation Filter Operators

Use filter operators to refine the data payload sent to your activation targets. When defining activation filters, you can apply these operators to specific attributes to ensure only the most relevant data triggers an update in your downstream systems.

## Text Operators

These operators are available for attributes with a text data type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e46">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e49">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e52">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Is Changed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Checks if the value of the attribute has changed on the event being evaluated.
              If the value remains the same, the record is filtered out.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Loyalty_Status</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> Is Changed </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">No Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute is null or empty.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Email_Address</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> No Value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Has Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute isn’t null or empty.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Phone_Number</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> Has Value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Equal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute exactly matches the specified
              value.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Gender</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘Female’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Not Equal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute doesn’t match the specified value.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Region</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘North’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Contains</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute contains the specified string. This
              operator ignores null values.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Job_Title</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘Manager’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Does Not Contain</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute doesn’t contain the specified string. This
              operator ignores null values.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Email</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘test’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Begins With</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute starts with the specified
              characters.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Postal Code</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘94’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Ends With</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute ends with the specified characters.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Email</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘.org’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Exists As A Whole Word</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the specified string exists as a distinct word within the
              attribute.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Description</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘urgent’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Matches</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records based on a specified pattern (often used for wildcards or
              specific formatting).</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> SKU</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘AB-????’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Does not Match</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records that don’t follow the specified pattern.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> SKU</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘X-????’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">In</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute matches one of the values in a provided
              list.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> State</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘CA, NY, TX’</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e46 ">Not In</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e49 ">Matches records where the attribute doesn’t match any value in a provided
              list.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e52 ">
              <p><strong>Attribute:</strong> Status</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> ‘Inactive, Suspended’</p>
            </td>

          </tr>
        </tbody>
      </table>

## Number Operators

These operators are available for attributes with a **Number** data type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e398">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e401">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e404">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">No Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value is null.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Credit_Score</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> No Value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">Has Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value isn’t null.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Phone_Number</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> Has Value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">Equal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value equals the specified number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Age</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 25</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">Not Equal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value doesn’t equal the specified number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Items_in_Cart</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 0</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">Less Than</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value is smaller than the specified number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Inventory_Count</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 30</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">Less Than or Equal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value is smaller than or equal to the specified
              number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Order_Total</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 50.00</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">Greater Than</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value is larger than the specified number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Lifetime_Value</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 1000</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">Greater Than or Equal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value is larger than or equal to the specified
              number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Loyalty_Points</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 500</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">Between</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value falls between two specified numbers
              (inclusive).</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Age</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 18, 35</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e398 ">Not Between</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e401 ">Matches records where the value falls outside two specified numbers.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e404 ">
              <p><strong>Attribute:</strong> Risk_Score</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 1, 5</p>
            </td>

          </tr>
        </tbody>
      </table>

## Date and Timestamp Operators

These operators are available for Date and Timestamp (Date/Time) data types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e658">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e661">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e664">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">No Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records where the date is null.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Expiry_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> No Value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">Has Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records where the date isn’t null.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Activation_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> Has Value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">Anniversary Of</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records where the month and day match the current date, regardless of
              year.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Birthdate</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> Anniversary Of</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">Not Anniversary Of</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records where the month and day don’t match the current date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Join_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> Not Anniversary Of</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">Equal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records on a specific date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Event_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 2025-01-01</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">Before</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records before a specific date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Created_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 2024-01-01</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">After</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records after a specific date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Last_Modified</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 2025-06-01</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">Equal or Before</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records on or before a specific date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Due_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 2025-12-31</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">Equal or After</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records on or after a specific date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Start_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 2025-01-01</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">Between</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records falling between two specific dates.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Promo_Period</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 2025-01-01, 2025-01-31</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e658 ">Not Between</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e661 ">Matches records falling outside two specific dates.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e664 ">
              <p><strong>Attribute:</strong> Blackout_Dates</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 2025-12-20, 2025-12-31</p>
            </td>

          </tr>
        </tbody>
      </table>

## Relative to Now Filters

Use these operators to filter dates relative to the moment that the activation runs. These are useful for rolling windows (for example, "users active in the last 30 days").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e937">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e940">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161884e943">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e937 ">In the next N days</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e940 ">Matches dates occurring within the next specified number of days.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e943 ">
              <p><strong>Attribute:</strong> Renewal_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 30</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e937 ">In the last N days</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e940 ">Matches dates that occurred within the past specified number of days.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e943 ">
              <p><strong>Attribute:</strong> Last_Purchase</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 90</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e937 ">In the next N months</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e940 ">Matches dates occurring within the next specified number of months.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e943 ">
              <p><strong>Attribute:</strong> Target_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 3</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e937 ">In the last N months</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e940 ">Matches dates that occurred within the past specified number of months.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e943 ">
              <p><strong>Attribute:</strong> Last_Login</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 6</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e937 ">In the next N years</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e940 ">Matches dates occurring within the next specified number of years.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e943 ">
              <p><strong>Attribute:</strong> Maturity_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 1</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e937 ">In the last N years</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e940 ">Matches dates that occurred within the past specified number of years.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e943 ">
              <p><strong>Attribute:</strong> Join_Date</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 5</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e937 ">Before the last N days</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e940 ">Matches dates that occurred before a rolling window of days.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d161884e943 ">
              <p><strong>Attribute</strong>: Last_Contact</p>
              <p style="margin-bottom:0;"><strong>Value:</strong> 180 (Filters for users not contacted in over 6 months)</p>
            </td>

          </tr>
        </tbody>
      </table>