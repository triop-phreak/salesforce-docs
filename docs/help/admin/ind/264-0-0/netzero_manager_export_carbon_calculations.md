---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e590e837c69933ee3f7410162b08d61702d729946f479568a6497682ea2cfcd
title: Export Carbon Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_export_carbon_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_export_carbon_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e249ef4476eeb6aef95f3783205d6b37254d1c04dcce5c81ffc5b1bf469c0de8
description: Export the greenhouse gas emissions calculations used in the annual emissions inventory and carbon footprints to audit Net Zero Cloud calculations. Auditors can view the original values used in the calculations and verify the calculations in the energy use records related to Stationary Asset Carbon Footprints, Vehicle Asset Carbon Footprints, Scope 3 Carbon Footprint, and Annual Emissions Inventory.
products:
  - Net Zero
release: "264"
---
# Export Carbon Calculations

Export the greenhouse gas emissions calculations used in the annual emissions inventory and carbon footprints to audit Net Zero Cloud calculations. Auditors can view the original values used in the calculations and verify the calculations in the energy use records related to Stationary Asset Carbon Footprints, Vehicle Asset Carbon Footprints, Scope 3 Carbon Footprint, and Annual Emissions Inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Starter or Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19020e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19020e75 ">To export formulas and original values used in carbon calculations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19020e75 ">
              <p style="margin-bottom:0;">Manage Carbon Calculations</p>
            </td>

          </tr>
        </tbody>
      </table>

Be sure that Store Calculation Metadata for Calculation Export is turned on. See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&type=5&language=en_US).

The energy use records created or updated before you turn on the Store Calculation Metadata for Calculation Export feature don’t have the calculation detail information to export. To include the calculation detail, save or modify the record and then perform a recalculation on the annual emissions inventory or carbon footprint record from which you want to export calculations. See [Recalculate Records](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalculate_record.htm&type=5&language=en_US).

1. From the App Launcher, find and select a carbon footprint or **Annual Emissions Inventory**.
2. Open a record.
3. From the actions menu, select **Export Calculations**.
4. To search for energy use records within a date range, select the start and end dates of that range.
5. To export formulas and original values used in calculations, select the objects.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Object selection depends on the energy use objects related to the carbon footprint or annual emissions inventory.
    
    When exporting energy use calculations, the start date of the energy use records should be between the export date range.
6. Click **Export**.
    
    You receive a notification when the calculation export is complete.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note For data security and privacy, the generated CSV files are not available in the carbon footprint or Annual Emissions Inventory records.
7. From the App Launcher, find and select **Files**.
    
    You can also download the generated CSV file from your personal Files.
8. To view the generated calculations, click the generated CSV file.
    
    The file name syntax is {ENTITY\_NAME\]\_{SEARCH\_START\_DATE}\_{SEARCH\_END\_DAY}\_{SEQUENCE\_NUMBER}. For example: VehicleAssetEnrgyUse\_2024-03-15\_2024-03-30\_14.csv.
    
    You can export up to 20,000 records per entity. One CSV file can contain up to 20,000 rows. If the exported calculations exceed 20,000 rows, the app creates multiple files. If more than one file is generated for the entity, the app optionally adds {SEQUENCE\_NUMBER}.
9. To download the file, from the actions menu for the file, click **Download**.

- **[Net Zero Cloud Object Fields for Export Calculations](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_object_fields_for_export_calculations.htm&release=264.0.0&type=5)**  
    Use the Export Calculations feature to view the original values used in the calculations and to verify the calculations in the energy use records related to Stationary Asset Carbon Footprints, Vehicle Asset Carbon Footprints, Scope 3 Carbon Footprint, and Annual Emissions Inventory.