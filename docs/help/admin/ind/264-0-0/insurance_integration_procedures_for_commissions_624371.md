---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3349b20674f0d82cc9a93133b0acff0600ca8d18cc457dfbd1f3bc56e92f19b
title: Integration Procedures for Commissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_integration_procedures_for_commissions_624371.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_integration_procedures_for_commissions_624371.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adc1ddce39a430e70cc520bd955b13c7ced3ab2cc71678464871db4176936bc4
description: If a commission calculation requires data from multiple sources, use Integration Procedures to pull all the necessary data together. You can incorporate matrix lookups into an Integration Procedure, have the Integration Procedure use an Omnistudio Data Mapper to fetch data from another source, and then factor that data into the calculation.
products:
  - Insurance
release: "264"
---
# Integration Procedures for Commissions

If a commission calculation requires data from multiple sources, use Integration Procedures to pull all the necessary data together. You can incorporate matrix lookups into an Integration Procedure, have the Integration Procedure use an Omnistudio Data Mapper to fetch data from another source, and then factor that data into the calculation.

Example: You can pay an additional commission based on how many policies a producer sold in the last six months.

For a $10,000 premium:

1. Use a flat matrix to calculate the base commission rate.
    
    Looking up the $10,000 premium on the matrix, a 15% rate applies. So multiply $10,000 by 15%.
    
    $10,000 x 15% = $1,500 base commission
2. Use a Data Mapper to calculate the number of policies sold by the producer in last six months.
    
    Let's say it's 10 policies.
3. Use another matrix to calculate an add-on commission based on the base commission and the number of policies sold.
    
    Looking up 10 policies, a 5% rate applies. So multiply the $1,500 base commission by 5%.
    
    $1,500 x 5% = $75 add-on commission
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111218e75">
                <p style="margin-bottom:0;">Number of Policies Low</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111218e81">
                <p style="margin-bottom:0;">Number of Policies High</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111218e87">
                <p style="margin-bottom:0;">Rate</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Number of Policies Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e75 ">
                <p style="margin-bottom:0;">0</p>
              </td>

              <td data-label="Number of Policies High" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e81 ">
                <p style="margin-bottom:0;">5</p>
              </td>

              <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e87 ">
                <p style="margin-bottom:0;">4%</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Number of Policies Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e75 ">
                <p style="margin-bottom:0;">6</p>
              </td>

              <td data-label="Number of Policies High" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e81 ">
                <p style="margin-bottom:0;">10</p>
              </td>

              <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e87 ">
                <p style="margin-bottom:0;">5%</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Number of Policies Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e75 ">
                <p style="margin-bottom:0;">11</p>
              </td>

              <td data-label="Number of Policies High" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e81 ">
                <p style="margin-bottom:0;">20</p>
              </td>

              <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e87 ">
                <p style="margin-bottom:0;">7%</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Number of Policies Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e75 ">
                <p style="margin-bottom:0;">21</p>
              </td>

              <td data-label="Number of Policies High" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e81 ">
                <p style="margin-bottom:0;">1,000</p>
              </td>

              <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d111218e87 ">

              </td>

            </tr>
          </tbody>
        </table>
4. Add the base commission to the add-on commission to get the total commission.
    
    $1,500 + $75 = $1,575 total commission