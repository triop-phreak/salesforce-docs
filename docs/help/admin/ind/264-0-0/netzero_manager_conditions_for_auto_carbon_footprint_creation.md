---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f6e2419a86282a64cabbf5c74c7b9b987a1ce43fb919331d312ab10d3b7eedf
title: Conditions for Automatic Creation of Carbon Footprints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_conditions_for_auto_carbon_footprint_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_conditions_for_auto_carbon_footprint_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a5a094062fde108cc8653b94158fcb9cd0c9d11ceba143c1837c910d558c0fa
description: When an energy use record is created without the carbon footprint information, you can set the Net Zero Cloud configuration options to automatically assign or create a carbon footprint.
products:
  - Net Zero
release: "264"
---
# Conditions for Automatic Creation of Carbon Footprints

When an energy use record is created without the carbon footprint information, you can set the Net Zero Cloud configuration options to automatically assign or create a carbon footprint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For more information about Net Zero Cloud configurations, see [Enable Net Zero Cloud Automation](https://help.salesforce.com/articleView?id=ind.netzero_setup_enable_automation.htm&language=en_US)

- When the Assign Carbon Footprint to Energy Use Records is enabled, the app finds a relevant carbon footprint record that matches both the emissions source and the energy use record start date and/or end date, and assigns the carbon footprint record to the energy use record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The energy use record start date and/or end date must be within the carbon footprint start date and end date and within the default reporting year setting.
- If there’s no carbon footprint for the energy use record’s emissions source and the energy use record start date and/or end date, and the Auto-Create Carbon Footprints preference is enabled, then the app creates a carbon footprint and assigns it to the energy use record.
    
    These carbon footprint fields are automatically filled.
    
    - Name: The name syntax is {STATIONARY\_ASSET\_ENVIRONMENTAL\_SOURCE}\_ CY/FY(based on the selected reporting year type)\_YYYY
    - Start Date: If the selected reporting year type is Fiscal Year, the start date is set based on the start date mentioned in the Company Information. If the selected reporting year type is Calendar Year, the start date is set to 1st January of the year for which the carbon footprint is created.
    - End date: If the selected reporting year type is Fiscal Year, the end date is set to one year from the start date mentioned in the Company Information. If the selected reporting year type is Calendar Year, the end date is set to 31st December of the year for which the carbon footprint is created.
    - Footprint Stage: If the automatically created carbon footprint is a Stationary Asset Carbon Footprint, Vehicle Asset Carbon Footprint, or Scope 3 Carbon Footprint, the footprint stage is set to Emission Source Confirmation. If the automatically created footprint is a Waste Footprint, the footprint stage is set to Waste Source Confirmation.
    
    Here are some additional conditions depending on whether values exist for energy use record’s emissions source, the energy use record start date and/or end date, and the generated waste’s disposal site type:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Additional Conditions for Carbon Footprint Record Creation">
          <caption>Additional Conditions for Carbon Footprint Record Creation</caption>
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37776e117"> Energy Use Record</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37776e120">Energy Use Values</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37776e123">Create Carbon Footprint?</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Stationary asset energy use</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Yes</p>
                <p dir="ltr">Start date = Yes</p>
                <p style="margin-bottom:0;" dir="ltr">End date = Yes</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a carbon footprint record</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">
                <p dir="ltr">Stationary asset energy </p>
                <p style="margin-bottom:0;" dir="ltr">use</p>
              </td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Yes</p>
                <p dir="ltr">Start date = Yes</p>
                <p style="margin-bottom:0;" dir="ltr">End date = No</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Don’t find or create a carbon footprint record</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">
                <p dir="ltr">Stationary asset energy </p>
                <p style="margin-bottom:0;" dir="ltr">use</p>
              </td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Yes</p>
                <p dir="ltr">Start date = No</p>
                <p style="margin-bottom:0;" dir="ltr">End date = Yes</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Don’t find or create a carbon footprint record</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">
                <p dir="ltr">Stationary asset energy </p>
                <p style="margin-bottom:0;" dir="ltr">use</p>
              </td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Yes</p>
                <p dir="ltr">Start date = No</p>
                <p style="margin-bottom:0;" dir="ltr">End date = No</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Don’t find or create a carbon footprint record</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Vehicle asset energy use</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Yes</p>
                <p dir="ltr">Start date = Yes</p>
                <p style="margin-bottom:0;" dir="ltr">End date = No</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a carbon footprint record</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Vehicle asset energy use</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Yes</p>
                <p dir="ltr">Start date = No</p>
                <p style="margin-bottom:0;" dir="ltr">End date = Yes</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a carbon footprint record</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Vehicle asset energy use</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Yes</p>
                <p dir="ltr">Start date = No</p>
                <p style="margin-bottom:0;" dir="ltr">End date = No</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Don’t find or create a carbon footprint record</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Generated waste</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Stationary Asset Environmental Source</p>
                <p dir="ltr">Start date = Yes</p>
                <p dir="ltr">End date = Yes</p>
                <p style="margin-bottom:0;" dir="ltr">Disposal Site Type = Offsite</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a scope 3 carbon footprint record and a waste
                footprint</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Generated waste</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Stationary Asset Environmental Source</p>
                <p dir="ltr">Start date = Yes</p>
                <p dir="ltr">End date = No</p>
                <p style="margin-bottom:0;" dir="ltr">Disposal Site Type = Offsite</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a scope 3 carbon footprint record and a waste
                footprint</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Generated waste</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Stationary Asset Environmental Source</p>
                <p dir="ltr">Start date = No</p>
                <p dir="ltr">End date = Yes</p>
                <p style="margin-bottom:0;" dir="ltr">Disposal Site Type = Offsite</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a scope 3 carbon footprint record and a waste
                footprint</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Generated waste</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Stationary Asset Environmental Source</p>
                <p dir="ltr">Start date = Yes</p>
                <p dir="ltr">End date = Yes</p>
                <p style="margin-bottom:0;" dir="ltr">Disposal Site Type = Onsite</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a waste footprint</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Generated waste</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Stationary Asset Environmental Source</p>
                <p dir="ltr">Start date = Yes</p>
                <p dir="ltr">End date = No</p>
                <p style="margin-bottom:0;" dir="ltr">Disposal Site Type = Onsite</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a waste footprint</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Generated waste</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Stationary Asset Environmental Source</p>
                <p dir="ltr">Start date = No</p>
                <p dir="ltr">End date = Yes</p>
                <p style="margin-bottom:0;" dir="ltr">Disposal Site Type = Onsite/Offsite</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a waste footprint</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Generated waste</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Scope 3 Emissions Source</p>
                <p dir="ltr">Start date = Yes</p>
                <p dir="ltr">End date = Yes</p>
                <p style="margin-bottom:0;" dir="ltr">Disposal Site Type = Offsite</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a scope 3 carbon footprint record and a waste
                footprint</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Generated waste</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Scope 3 Emissions Source</p>
                <p dir="ltr">Start date = Yes</p>
                <p dir="ltr">End date = No</p>
                <p style="margin-bottom:0;" dir="ltr">Disposal Site Type = Offsite</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a scope 3 carbon footprint record and a waste
                footprint</td>

            </tr>
            <tr class="">
              <td data-label="Energy Use Record" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e117 ">Generated waste</td>

              <td data-label="Energy Use Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e120 ">
                <p dir="ltr">Emissions source = Scope 3 Emissions Source</p>
                <p dir="ltr">Start date = No</p>
                <p dir="ltr">End date = Yes</p>
                <p style="margin-bottom:0;" dir="ltr">Disposal Site Type = Offsite</p>
              </td>

              <td data-label="Create Carbon Footprint?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d37776e123 ">Find or create a scope 3 carbon footprint record and a waste
                footprint</td>

            </tr>
          </tbody>
        </table>

The carbon footprints aren’t associated or created if

- The energy use record’s start date or end date spans two carbon footprints.
- There are multiple matching carbon footprints.
- The carbon footprint record includes custom required fields for which default values haven’t been set.
- The carbon footprint record includes custom validations that are failing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Automatic creation of carbon footprints doesn’t support custom fiscal periods. See [Set the Fiscal Year](https://help.salesforce.com/s/articleView?id=xcloud.setting_the_fiscal_year.htm&type=5&language=en_US).

If you bulk uploaded energy use records and your file includes multiple records for the same footprint year or reporting year:

- In non-concurrent mode, Net Zero Cloud creates one carbon footprint record and maps all energy use records for the same asset and reporting year to that footprint.
- In concurrent mode, Net Zero Cloud creates a separate carbon footprint for each energy use record processed concurrently. Energy use records processed subsequently aren't related to the footprint.