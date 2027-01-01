---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c22bdb9eacaa26d220cde4c8c25cdccad447fe27f58216f08778b00200874dc
title: Prepare a CSV File to Upload to a Calculation Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_prepare_a_csv_file_to_upload_to_a_calculation_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_a_csv_file_to_upload_to_a_calculation_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b60b312313ae5aa597d5024b431ddc515bafbf46af8931d2f2d64db6ae09956
description: For the managed package runtime, you must take specific steps to configure CSV files for uploading to populate a calculation matrix.
products:
  - Omnistudio
release: "264"
---
# Prepare a CSV File to Upload to a Calculation Matrix (Managed Package)

For the managed package runtime, you must take specific steps to configure CSV files for uploading to populate a calculation matrix.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

Starting in the CME Summer '18 release, the following limits are supported:

- Input and output rows: 12,752 total characters (max)
- Columns: Approximately 500 (max) depending on amount of data in columns.
- Rows displayed: 2000 (max)

Before you start the upload, follow the guidelines below to make sure that your CSV file is formatted for use as a calculation matrix.

1. Add a header name to each column.
    
    Make your headers short and easy to read and understand. Column headers get imported with the CSV data, which means you don't have to rename them all in Vlocity if they're well named in the CSV file.
    
    - For input columns, give each column a name that you'll use as an input variable.
        
        This makes it possible for Vlocity to correctly pass in input variables when a matrix lookup calls a calculation matrix.
    - Whenever possible, create consistent column names for input columns.
        
        This makes it possible for an input JSON to provide one input variable that can be used by multiple matrix lookups in a calculation procedure.
        
        For example, for two CSV files you plan to use as matrices in a single calculation procedure, name the input column for liability limit **liabilityLimit** in both CSV files.
    - For output columns, enter unique column names that you will use as output variables in calculation procedures.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)
    
    Tip
    
    When it's time to update a calculation matrix with new data--like every time a government makes a change to its insurance regulations--you can do it with a CSV file. Vlocity is smart enough to scan your CSV file for new rows and changed data in existing row. Only those new and changed rows get uploaded, which vastly reduces the amount of time an upload takes, especially for huge matrices.
    
    You must make sure that all column header names exactly match those in the current calculation matrix.
2. Create rows.
    
    Each row must include a unique combination of input values.
    
    Multiple rows can contain the same output value or combination of values for different input values.
    
    When you build ranges, each set of values must have the same range values. For example, if the following conditions are true:
    
    - Ranges are 1, 20, and 300 for input 1.
    - Ranges are a, b, and c for input 2.
    
    Here's how the table is formatted:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78802e170">
                  <p style="margin-bottom:0;">input1</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78802e176">
                  <p style="margin-bottom:0;">input2</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78802e182">
                  <p style="margin-bottom:0;">output1</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="input1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e170 ">
                  <p style="margin-bottom:0;">1</p>
                </td>

                <td data-label="input2" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e176 ">
                  <p style="margin-bottom:0;">a</p>
                </td>

                <td data-label="output1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e182 ">
                  <p style="margin-bottom:0;">0.1</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="input1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e170 ">
                  <p style="margin-bottom:0;">1</p>
                </td>

                <td data-label="input2" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e176 ">
                  <p style="margin-bottom:0;">b</p>
                </td>

                <td data-label="output1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e182 ">
                  <p style="margin-bottom:0;">0.2</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="input1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e170 ">
                  <p style="margin-bottom:0;">1</p>
                </td>

                <td data-label="input2" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e176 ">
                  <p style="margin-bottom:0;">c</p>
                </td>

                <td data-label="output1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e182 ">
                  <p style="margin-bottom:0;">0.3</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="input1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e170 ">
                  <p style="margin-bottom:0;">20</p>
                </td>

                <td data-label="input2" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e176 ">
                  <p style="margin-bottom:0;">a</p>
                </td>

                <td data-label="output1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e182 ">
                  <p style="margin-bottom:0;">0.4</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="input1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e170 ">
                  <p style="margin-bottom:0;">20</p>
                </td>

                <td data-label="input2" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e176 ">
                  <p style="margin-bottom:0;">b</p>
                </td>

                <td data-label="output1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e182 ">
                  <p style="margin-bottom:0;">0.5</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="input1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e170 ">
                  <p style="margin-bottom:0;">20</p>
                </td>

                <td data-label="input2" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e176 ">
                  <p style="margin-bottom:0;">c</p>
                </td>

                <td data-label="output1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e182 ">
                  <p style="margin-bottom:0;">0.6</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="input1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e170 ">
                  <p style="margin-bottom:0;">300</p>
                </td>

                <td data-label="input2" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e176 ">
                  <p style="margin-bottom:0;">a</p>
                </td>

                <td data-label="output1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e182 ">
                  <p style="margin-bottom:0;">0.7</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="input1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e170 ">
                  <p style="margin-bottom:0;">300</p>
                </td>

                <td data-label="input2" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e176 ">
                  <p style="margin-bottom:0;">b</p>
                </td>

                <td data-label="output1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e182 ">
                  <p style="margin-bottom:0;">0.8</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="input1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e170 ">
                  <p style="margin-bottom:0;">300</p>
                </td>

                <td data-label="input2" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e176 ">
                  <p style="margin-bottom:0;">c</p>
                </td>

                <td data-label="output1" class="slds-cell-wrap" style="vertical-align:top;" headers="d78802e182 ">
                  <p style="margin-bottom:0;">0.9</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    Here's a more realistic example showing a CSV file that will become a calculation matrix for car values, to be used to rate auto policies:
    
    ![The CSV columns are carValue, carSymbol, carValueCCD, and carValueCOLL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/calcmatrix_carvalue.jpg)