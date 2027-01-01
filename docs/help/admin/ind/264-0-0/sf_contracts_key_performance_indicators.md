---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98290e27cc1f1a9b4bc8312471565c087d8773782565cbcce2372581d785639f
title: Key Performance Indicators in Salesforce Contracts Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_key_performance_indicators.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_key_performance_indicators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb6cf781f54e71531a9da16be6dde830fae58da253f7a222332380d78e2c5e4e
description: Learn the definitions and calculations of key metrics shown in Salesforce Contracts Analytics.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Key Performance Indicators in Salesforce Contracts Analytics

Learn the definitions and calculations of key metrics shown in Salesforce Contracts Analytics.

This table lists the key metrics and their calculations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52253e43">Metrics</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52253e46">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52253e49">Calculations</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52253e52">Dashboard Name</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e43 ">
            <p style="margin-bottom:0;">#Total Contracts Initiated</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e46 ">Number of contracts created in a selected duration.</td>

          <td data-label="Calculations" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e49 ">Number of all contract records created in the selected duration.</td>

          <td data-label="Dashboard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e52 ">Contract Admin, Sales Admin</td>

        </tr>
        <tr class="">
          <td data-label="Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e43 ">#Contracts Canceled or Expired</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e46 ">Number of contracts canceled or expired in a selected duration.</td>

          <td data-label="Calculations" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e49 ">Number of all Contracts where the status is "Contract Expired" or "Canceled".</td>

          <td data-label="Dashboard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e52 ">Contract Admin</td>

        </tr>
        <tr class="">
          <td data-label="Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e43 ">%Cancellation or Expired</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e46 ">Percentage of contracts canceled or expired in a selected duration.</td>

          <td data-label="Calculations" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e49 ">(Number of Contracts Canceled or Expired / Total Contracts Initiated) * 100</td>

          <td data-label="Dashboard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e52 ">Contract Admin</td>

        </tr>
        <tr class="">
          <td data-label="Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e43 ">Average Completion Time</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e46 ">Average time to complete a contract.</td>

          <td data-label="Calculations" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e49 ">
            <p>Average completion time of contracts where the status is Activated, Contracts Expired, Contract Terminated or Canceled.</p>
            <p>For the contracts in Activated, Contract Expired, or Contract Terminated status, the end date is the activated date of the contract. For the contracts in Canceled status, the end date is the date the contract was last modified.</p>
            <p>Start Date is the Created By date</p>
            <p style="margin-bottom:0;">Completion Time = End Date - Start Date</p>
          </td>

          <td data-label="Dashboard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e52 ">Contract Admin</td>

        </tr>
        <tr class="">
          <td data-label="Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e43 ">Total Active Contract Revenue</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e46 ">Revenue from all the contracts in the active status.</td>

          <td data-label="Calculations" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e49 ">Total price of all sales contract lines where the contract status is Active.</td>

          <td data-label="Dashboard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e52 ">Sales Admin</td>

        </tr>
        <tr class="">
          <td data-label="Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e43 ">Total Draft Contract Revenue</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e46 ">Revenue from all the contracts in the draft status.</td>

          <td data-label="Calculations" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e49 ">Total price of all sales contract lines where the contract status is Draft.</td>

          <td data-label="Dashboard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e52 ">Sales Admin</td>

        </tr>
        <tr class="">
          <td data-label="Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e43 ">Total Expired/Canceled Contract Revenue</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e46 ">Revenue from all the contracts in the expired or canceled status.</td>

          <td data-label="Calculations" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e49 ">Total price of all sales contract lines where the contract status is Expired or Canceled.</td>

          <td data-label="Dashboard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52253e52 ">Sales Admin</td>

        </tr>
      </tbody>
    </table>