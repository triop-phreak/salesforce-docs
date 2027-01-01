---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9771a7ec44f0091b279fabcaa9e36d6c7045694e21893d6384766fe95f01e3c0
title: Sync Your Local Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_predicted_supply_chain_carbon_emissions_local_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_local_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59396034b7358d0953252d5a41d6a096a44f12d691654a99980b87dd2f90f61c
description: Predict carbon emissions from supply chain activities by using data from the Scope 3 Procurement Item records and the Procurement Emissions Factor Set Item records.
products:
  - Net Zero
release: "264"
---
# Sync Your Local Data

Predict carbon emissions from supply chain activities by using data from the Scope 3 Procurement Item records and the Procurement Emissions Factor Set Item records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the CRM Analytics for Net Zero add-on license</td></tr></tbody></table>

Sync these fields to ensure that the data required to predict carbon emissions from supply chain activities is available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24835e81">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24835e84">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24835e87">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d24835e81 ">Scope 3 Procurement Item</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e84 ">Procurement Emissions Factor Set Item ID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e87 ">ID of the procurement emissions factor set item record that contains the emissions
            factor to be applied to the procurement item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e84 ">Purchase Quantity </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e87 ">Quantity of the procurement items that are purchased.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e84 ">Report Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e87 ">Date included in reports and dashboards for the scope 3 procurement item. The report
            date can be the report end date, the first day of the calendar year in the reporting year, or
            the current date.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e84 ">Scope 3 Procurement Item ID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e87 ">ID of the scope 3 procurement item record.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e84 ">Scope 3 Quantity-Based Emissions (tCO2e) </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e87 ">Calculated quantity-based scope 3 emissions for the procurement item record. The value
            is calculated based on the quantity of items purchased and the product emissions
            factor.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e84 ">Scope 3 Spend-Based Emissions (tCO2e)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e87 ">Calculated spend-based scope 3 emissions for the procurement item record.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e84 ">Spent Amount </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e87 ">Amount spent for the procurement item in the currency selected for the parent
            procurement summary record.</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24835e81 ">Procurement Emissions Factor Set Item</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e84 ">Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e87 ">Name of the procurement emissions factor set item record that contains the emissions
            factor to be applied to the procurement item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e84 ">Procurement Emissions Factor Set Item ID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24835e87 ">ID of the procurement emissions factor set item record that contains the emissions
            factor to be applied to the procurement item.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&type=5&language=en_US)