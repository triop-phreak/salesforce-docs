---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ade79c4c3d123d884b362691e66e97996e9044ad83ae95f3e4ad96230cd36ec7
title: Net Zero Cloud Object Fields for Export Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_object_fields_for_export_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_object_fields_for_export_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7caf07475ba34ee9cf944e8bd87afef2d1535c576f5420dfc304b6c036ee0437
description: Use the Export Calculations feature to view the original values used in the calculations and to verify the calculations in the energy use records related to Stationary Asset Carbon Footprints, Vehicle Asset Carbon Footprints, Scope 3 Carbon Footprint, and Annual Emissions Inventory.
products:
  - Net Zero
release: "264"
---
# Net Zero Cloud Object Fields for Export Calculations

Use the Export Calculations feature to view the original values used in the calculations and to verify the calculations in the energy use records related to Stationary Asset Carbon Footprints, Vehicle Asset Carbon Footprints, Scope 3 Carbon Footprint, and Annual Emissions Inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Starter or Growth license</td></tr></tbody></table>

These objects and fields support the Export Calculations feature.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d22784e67">Object</th>
        <th class="slds-cell-wrap" scope="col" id="d22784e70">Fields</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d22784e67">AirTravelEnrgyUse</td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d22784e70">
          <ul>
            <li>Ch4PassengerKmInKgCo2e </li>

            <li>Ch4PassengerMileInKgCo2e </li>

            <li>Co2PassengerKmInKg </li>

            <li>Co2PassengerMileInKg </li>

            <li>N2oPassengerKmInKgCo2e </li>

            <li>N2oPassengerMileInKgCo2e </li>

            <li>Scope3EmissionsInTco2e </li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d22784e67">FrgtHaulingEnrgyUse</td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d22784e70">
          <ul>
            <li>Ch4EmissionsInKg</li>

            <li>Co2EmissionsInKg</li>

            <li>N2oEmissionsInKg</li>

            <li>Scope3EmissionsInTco2e</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d22784e67">GeneratedWaste</td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d22784e70">
          <ul>
            <li>Scope1EmissionsInTco2e</li>

            <li>Scp3DnstrmEndLifeSoldPrdct</li>

            <li>Scp3UpstrmWstGenInOper </li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d22784e67">GroundTravelEnrgyUse</td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d22784e70">
          <ul>
            <li>Ch4EmissionsInKg</li>

            <li>Co2EmissionsInKg</li>

            <li>N2oEmissionsInKg</li>

            <li>Scope3EmissionsInTco2e </li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d22784e67">HotelStayEnrgyUse</td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d22784e70">Scope3EmissionsInTco2e</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d22784e67">RentalCarEnrgyUse</td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d22784e70">
          <ul>
            <li>Ch4EmissionsInKg</li>

            <li>Co2EmissionsInKg</li>

            <li>N2oEmissionsInKg</li>

            <li>Scope3EmissionsInTco2e </li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d22784e67">Scope3PcmtItem</td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d22784e70">
          <ul>
            <li>CalculatedScope3EmssnInTco2e</li>

            <li>Scope3EmissionsInTco2 </li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d22784e67">StnryAssetEnrgyUse</td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d22784e70">
          <ul>
            <li>Ch4EmissionsInKg</li>

            <li>Co2EmissionsInKg</li>

            <li>N2oEmissionsInKg</li>

            <li>Scope1EmissionsInTco2e</li>

            <li>Scope2LocBasedEmssnInTco2e</li>

            <li>Scope2MktBasedEmssnInTco2e</li>

            <li>Scope3DnstrmEmissionsInTco2e</li>

            <li>Scope3UpstrmEmissionsInTco2e </li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d22784e67">VehicleAssetEnrgyUse</td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d22784e70">
          <ul>
            <li>Ch4EmissionsInKg</li>

            <li>Co2EmissionsInKg</li>

            <li>N2oEmissionsInKg</li>

            <li>Scope1EmissionsInTco2e</li>

            <li>Scope2LocBasedEmssnInTco2e</li>

            <li>Scope2MktBasedEmssnInTco2e</li>

            <li>Scope3DnstrmEmissionsInTco2e</li>

            <li>Scope3UpstrmEmissionsInTco2e </li>

          </ul>

        </td>
      </tr>
    </tbody></table>