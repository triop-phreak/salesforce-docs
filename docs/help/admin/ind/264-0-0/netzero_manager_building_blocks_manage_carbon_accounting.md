---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82c7ba417a908bd6525af37a3e1b14a94583264f621cca76a59c3e30ec6b71ab
title: Carbon Accounting Basics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_building_blocks_manage_carbon_accounting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_building_blocks_manage_carbon_accounting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 709177d9cb2b9de920c227e56def720c2df3664310d1685c304b96e74eb4d178
description: Here are the building blocks in Net Zero Cloud that help you manage the carbon accounting process. These components work together to provide a robust and comprehensive solution for managing your carbon accounting process.
products:
  - Net Zero
release: "264"
---
# Carbon Accounting Basics

Here are the building blocks in Net Zero Cloud that help you manage the carbon accounting process. These components work together to provide a robust and comprehensive solution for managing your carbon accounting process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Emissions Sources

Emissions sources represent enterprise assets that generate carbon emissions. You can classify emissions sources in Net Zero Cloud as:

Stationary Asset Environmental Sources

Assets that are stationary in nature, such as office buildings, data centers, or warehouses.

Vehicle Asset Emissions Sources

Assets that are mobile in nature, such as company vehicles or private jets.

Scope 3 Emissions Sources

Scope 3 activities, such as transportation, purchase of raw materials, and business travel.

For more information, see [Determine the Sources to Inventory](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_asset_inventory.htm&release=264.0.0&type=5 "Determine the emissions sources within your organizational boundary that you want to include in your carbon inventory. Then create a Sources record for each emissions source. Emissions sources are buildings, vehicles, or general scope 3, including business travel or procurement records. You can track energy usage for emissions that are defined.").

Energy Use Records

Energy use records are created for a specific date or date range and are associated with an emissions source. Examples include monthly electricity consumption for a stationary asset, a specific commercial flight, or the shipment of a package. You can enter energy consumption information, such as the quantity of electricity, diesel, or natural gas consumed over a specific period, in various units of measure that are specific to the activity or fuel being consumed. The energy use record references the emissions factors that are used to convert the entered consumption into carbon emissions.

For more information, see [Create Your Carbon Inventory](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_carbon_inv.htm&release=264.0.0&type=5 "Use your utility bills and travel records to record the energy consumption for your assets and travel activities. Create individual records for energy usage for any reporting period such as weekly, monthly, or yearly.").

Emissions Factors

Emissions factors are used to convert energy consumption into carbon emissions. Net Zero Cloud comes with preconfigured emissions factors in the form of reference datasets from standard government or private sources. You can also create your own records with emissions factors specific to a region, business sector, or country. For more information, see [Load Reference Data](https://help.salesforce.com/articleView?id=netzero_admin_reference_data.htm&language=en_US) and [Emissions Factors That Affect Calculations](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_emission_factors_building_calcs.htm&release=264.0.0&type=5 "To complete the emissions calculations, the energy use record gathers data from the emissions factors. The supplied values are industry-standard averages that Salesforce uses in its own calculations, but you can also use your own.").

Carbon Footprints

A carbon footprint is an estimate of the amount of CO2e released to the environment during an activity. Carbon footprints summarize values from multiple energy use records. You can classify carbon footprints in Net Zero Cloud to correspond to the emissions sources:

Stationary Asset Carbon Footprint

Contains overall emissions by scope, summarized from underlying energy uses for a stationary asset across all fuel types. Net Zero Cloud automatically creates Stationary Asset Carbon Footprint Item records to see summarized emissions information for a single fuel type.

Vehicle Asset Carbon Footprint

Contains overall emissions by scope, summarized from underlying energy uses for a vehicle asset.

Scope 3 Carbon Footprint

Contains overall emissions by scope 3 category, summarized from underlying energy uses for a scope 3 activity. You can associate a carbon footprint record to a scope 3 emissions source or a stationary source. For example, a warehouse can be the epicenter of scope 3 activities, such as purchase of goods and services, transportation and distribution, and waste generation. You can associate the required energy use records and procurement summary records to determine from which activities you want to calculate emissions.

Waste Footprint

Contains the aggregated waste and carbon emissions from waste generated either as part of operations or during the end-of-life of a product.

For more information, see [Manage Your Carbon Footprint](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_footprint.htm&release=264.0.0&type=5 "To measure a carbon footprint, Net Zero Cloud employs energy usage records for an asset or a business activity, usually for the calendar or fiscal year. If you’re missing data for any reporting period, you can fill the gaps manually or use system estimates.").

Here’s how the emissions sources, energy uses, emissions factors, and carbon footprints are mapped in Net Zero Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Mapping Emissions Sources, Energy Uses, Emissions Factors, and Carbon
        Footprints">
      <caption>Mapping Emissions Sources, Energy Uses, Emissions Factors, and Carbon
        Footprints</caption>
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37270e245">Emissions Source </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37270e248">Energy Use Type </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37270e251">Applicable Emissions Factors </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37270e254">Carbon Footprint Type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Emissions Source" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d37270e245 ">Stationary Asset Environmental Source </td>

          <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">Stationary Asset Energy Use </td>

          <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 ">
            <p dir="ltr">Other Emissions Factors</p>
            <p>Electricity Emissions Factors</p>
            <p style="margin-bottom:0;" dir="ltr">Refrigerant Emissions Factors</p>
          </td>

          <td data-label="Carbon Footprint Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e254 ">
            <p>Stationary Asset Carbon Footprint </p>
            <ul>
              <li>Stationary Asset Carbon Footprint Item (for Electricity) </li>

              <li>Stationary Asset Carbon Footprint Item (for Diesel)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">Generated Waste </td>

          <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 ">Waste Disposal Emissions Factors </td>

          <td data-label="Carbon Footprint Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e254 ">
            <p>Waste Footprint </p>
            <ul>
              <li>Waste Footprint Item (emissions by disposal type and waste type) </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Emissions Source" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e245 ">Vehicle Asset Emissions Source</td>

          <td data-label="Energy Use Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">Vehicle Asset Energy Use</td>

          <td data-label="Applicable Emissions Factors" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 ">Other Emissions Factors</td>

          <td data-label="Carbon Footprint Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e254 ">Vehicle Asset Carbon Footprint</td>

        </tr>
        <tr class="">
          <td data-label="Emissions Source" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d37270e245 ">Scope 3 Emissions Source </td>

          <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">Air Travel Energy Use </td>

          <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 ">Air Travel Emissions Factors </td>

          <td data-label="Carbon Footprint Type" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d37270e254 ">Scope 3 Carbon Footprint </td>

        </tr>
        <tr class="">
          <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">Ground Travel Energy Use </td>

          <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 "> Ground Travel Emissions Factors</td>

        </tr>
        <tr class="">
          <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">Freight Hauling Energy Use </td>

          <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 ">Freight Hauling Emissions Factors</td>

        </tr>
        <tr class="">
          <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">Rental Car Energy Use </td>

          <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 ">Rental Car Emissions Factors</td>

        </tr>
        <tr class="">
          <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">Hotel Stay Energy Use </td>

          <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 ">Hotel Stay Emissions Factors </td>

        </tr>
        <tr class="">
          <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">
            <p>Scope 3 Procurement Summary </p>
            <ul>
              <li>Scope 3 Procurement Item (for Business Travel) </li>

              <li>Scope 3 Procurement Item (for Purchased Goods and Services) </li>

            </ul>
          </td>

          <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 ">Procurement Emissions Factors</td>

        </tr>
        <tr class="">
          <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e248 ">Generated Waste </td>

          <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e251 ">Waste Disposal Emissions Factors </td>

          <td data-label="Carbon Footprint Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37270e254 ">
            <p>Waste Footprint </p>
            <ul>
              <li>Waste Footprint Item (emissions by disposal type and waste type)</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

Watch this video to understand more about how Net Zero Cloud's carbon accounting capabilities can help you track, measure, and reduce your carbon emissions.

If you can’t watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/play_btn.png) Intro to Net Zero Cloud Carbon Accounting](https://salesforce.vidyard.com/watch/qScQ41U4q89wDwn5EjWPMV).