---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cc03b59eb9e7f029672a0c5f2f6ecd55c7ee3241856ddac37d7ee1693fc0c72
title: Numeric Ranges in Decision Matrices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/numeric_ranges_in_decision_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.numeric_ranges_in_decision_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 571272336da4b776af6abcc998dbdc2a06a614207fbb58dea9833ab39fed0f84
description: Use numeric ranges to keep matrices with sizable data small. With number ranges, you can concisely specify a range of acceptable values in a matrix column instead of listing individual values.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Numeric Ranges in Decision Matrices

Use numeric ranges to keep matrices with sizable data small. With number ranges, you can concisely specify a range of acceptable values in a matrix column instead of listing individual values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

The number of rows in a decision matrix that uses a range column is determined by multiplying the number of unique values in the range column and the other input columns. For example, a decision matrix has these input columns: one number range column, and one text column. The number range column has three unique values and the text column has two unique values. For the matrix to include all combinations for these values, the matrix has six rows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note To resolve any issues with the data in number range columns in a decision matrix, download the data from the version that has issues. Then, create a matrix version with a higher version rank, and upload the downloaded data to the new version.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)

Important You must be consistent in defining the numeric value ranges in a 'Number Range' column across all rows in the matrix.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example

A city’s public administration office wants to define base fare for local public transport based on a citizen’s age and gender. Here’s how the office can set up the age criteria, gender, and the corresponding base fare by using a number range column to concisely capture the age values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d19327e84">Input Data</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19327e87">Output Data</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19327e93">Age (Number Range)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19327e96">Gender (Text)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19327e99">Base_Fare (Currency)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">0</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Female</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$0</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">0</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$0</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">10</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Female</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$0.75</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">10</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$0.75</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">18</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Female</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$2.5</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">18</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$3</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">55</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Female</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$1.5</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">55</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$2</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">65</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Female</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$0.75</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e93 ">65</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e84 d19327e96 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e87 d19327e99 ">$1</td>

              </tr>
            </tbody>
          </table>

The Age column is a number range. Each value in the Age column defines the start of a range. Each subsequent value represents the start of a new range, and therefore is excluded from the previous range. The column represents these ranges:

- From 0 through 9.99
- From 10 through 17.99
- From 18 through 54.99
- From 55 through 64.99
- 65 or above

According to the input condition in the matrix, here’s the base fare for citizens with these ages and genders:

- Age 9, Female: $0
- Age 10, Male: $0.75
- Age 44.5, Female: $2.5
- Age 56, Male: $2
- Age 65, Male: $1
- Age 70, Female: $0.75

If the city’s public administration office wants to keep the same base fare for all females below 18, here's how they can set up their input and output data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d19327e287">Input Data</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19327e290">Output Data</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19327e296">Age (Number Range)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19327e299">Gender (Text)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19327e302">Base_Fare (Currency)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e296 ">0</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e299 ">Female</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e290 d19327e302 ">$0</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e296 ">0</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e299 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e290 d19327e302 ">$0</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e296 ">10</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e299 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e290 d19327e302 ">$0.75</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e296 ">18</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e299 ">Female</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e290 d19327e302 ">$2.5</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e296 ">18</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e299 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e290 d19327e302 ">$3</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e296 ">55</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e299 ">Female</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e290 d19327e302 ">$1.5</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e296 ">55</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e299 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e290 d19327e302 ">$2</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e296 ">65</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e299 ">Female</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e290 d19327e302 ">$0.75</td>

              </tr>
              <tr class="">
                <td data-label="Age (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e296 ">65</td>

                <td data-label="Gender (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e287 d19327e299 ">Male</td>

                <td data-label="Base_Fare (Currency)" class="slds-cell-wrap" style="vertical-align:top;" headers="d19327e290 d19327e302 ">$1</td>

              </tr>
            </tbody>
          </table>

According to the input condition in this matrix, here’s the base fare for citizens with these ages and genders:

- Age 9, Female: $0
- Age 10, Male: $0.75
- Age 12, Female: $0
- Age 19, Female: $2.5
- Age 56, Male: $2
- Age 65, Male: $1
- Age 70, Female: $0.75

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example

This example highlights invalid data in the number range column:

Discounts Based on Gender and Age   
| Gender (Input) | Age (Input) | Discount (Output) |
| --- | --- | --- |
| Male | 0 | 5 |
| Male | 15 | 10 |
| Male | 100 | 20 |
| Female | 0 | 6 |
| Female | 20 | 12 |
| Female | 100 | 24 |

The values shown in the table is not allowed because it attempts to define different sets of numeric ranges for the "Age" column based on the "Gender" column (e.g., Age ranges for Male: \[0-14.99, 15-99.99, 100+\], versus Age ranges for Female: \[0-19.99, 20-99.99, 100+\]). This may create ambiguous and unpredictable lookup results, as the range boundaries would shift based on other input values.