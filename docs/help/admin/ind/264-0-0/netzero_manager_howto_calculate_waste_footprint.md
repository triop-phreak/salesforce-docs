---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ad9fabfbe8e9c022272d2e43fb33bf051c17c29443916481163d9a18f9ad883
title: Calculate Waste Footprints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_howto_calculate_waste_footprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_howto_calculate_waste_footprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80d3d80f5aace415fc6457490f2fae11cc5f24be7ef229822a8f567079869a72
description: Calculate waste footprints based on the energy consumption data and emissions for an asset source.
products:
  - Net Zero
release: "264"
---
# Calculate Waste Footprints

Calculate waste footprints based on the energy consumption data and emissions for an asset source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35403e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Here's an image that shows the high-level steps to perform waste accounting.

![Data flows to manage waste footprint](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_waste_footprint_workflow.png)

1. Load reference data or create emissions Factor records for Waste Disposal Emissions Factor.
    
    For more information, see [Load Reference Data](https://help.salesforce.com/articleView?id=netzero_admin_reference_data.htm&language=en_US) or [Create a Waste Disposal Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_waste_disposal_emissions_factor_set_record.htm&release=264.0.0&type=5 "Create a record for the emissions factors for scope 3 waste handling.").
2. Create Stationary Asset Environmental Source records for assets that are stationary in nature, such as office buildings, data centers, or warehouses that generate carbon emissions.
    
    For more information, see [Create a Stationary Asset Environmental Source Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_building_asset.htm&release=264.0.0&type=5 "A building asset, such as an office building, data center, or warehouse, is considered a stationary asset environmental source. For energy use records and carbon footprint records, a stationary asset is categorized as a commercial building or a data center. You can also include residential, multifamily, and industrial buildings under the commercial building category.").
3. Create Scope 3 Emissions Source records for scope 3 activities, such as waste generated in operations and end-of-life treatment of sold products.
    
    For more information, see [Create a Scope 3 Emissions Source Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_asset.htm&release=264.0.0&type=5 "A scope 3 activity that is the source of greenhouse gas emissions is considered a scope 3 emissions source. When you create an energy use record, you can associate the scope 3 emissions source with the record to track carbon sources by activity.").
4. Create Generated Waste records that capture the energy consumption data associated with waste generated in operations, the waste generated while treating end-of-life products that were sold, and other types of generated waste.
    
    For more information, see [Create a Generated Waste Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_generated_waste_record.htm&release=264.0.0&type=5 "Create a record for all the waste generated in operations, the waste generated while treating end-of-life products that were sold, and other types of generated waste.").
5. Based on automation preferences the waste footprint records are automatically generated or you can create waste footprint records related to the emissions based on the generated waste records.
    
    For more information, see [Enable Net Zero Cloud Automation](https://help.salesforce.com/articleView?id=netzero_setup_enable_automation.htm&language=en_US), [Conditions for Automatic Creation of Carbon Footprints](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_conditions_for_auto_carbon_footprint_creation.htm&release=264.0.0&type=5 "When an energy use record is created without the carbon footprint information, you can set the Net Zero Cloud configuration options to automatically assign or create a carbon footprint."), and [Create a Waste Footprint Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_waste_footprints.htm&release=264.0.0&type=5 "Create waste footprint records related to the emissions based on the related generated waste records.").

The table lists the objects that the building blocks for waste footprint map out connections with.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Mapping Emissions Sources, Energy Uses, Emissions Factors, and Waste
          Footprints">
        <caption>Mapping Emissions Sources, Energy Uses, Emissions Factors, and Waste
          Footprints</caption>
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35403e233">Emissions Source </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35403e236">Energy Use Type </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35403e239">Applicable Emissions Factors </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35403e242">Waste Footprint Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Emissions Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e233 ">Stationary Asset Environmental Source </td>

            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e236 ">Generated Waste </td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e239 ">Waste Disposal Emissions Factors </td>

            <td data-label="Waste Footprint Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e242 ">
              <p>Waste Footprint: </p>
              <ul>
                <li>Waste Footprint Item (emissions by disposal type and waste type) </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Emissions Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e233 ">Scope 3 Emissions Source </td>

            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e236 ">Generated Waste </td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e239 ">Waste Disposal Emissions Factors </td>

            <td data-label="Waste Footprint Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35403e242 ">
              <p>Waste Footprint: </p>
              <ul>
                <li>Waste Footprint Item (emissions by disposal type and waste type)</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>