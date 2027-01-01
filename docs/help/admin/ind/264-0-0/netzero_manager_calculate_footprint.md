---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 243d5a4052eeb42c2171897c5108e650b382b60892126cbcaa865c0c04f1bfe4
title: Carbon Footprints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_footprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_footprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db0b747e1d7d6db37f8c7380f4312113957f50d1f3a7af0c01bfd6c4d556adca
description: To measure a carbon footprint, Net Zero Cloud employs energy usage records for an asset or a business activity, usually for the calendar or fiscal year. If you’re missing data for any reporting period, you can fill the gaps manually or use system estimates.
products:
  - Net Zero
release: "264"
---
# Carbon Footprints

To measure a carbon footprint, Net Zero Cloud employs energy usage records for an asset or a business activity, usually for the calendar or fiscal year. If you’re missing data for any reporting period, you can fill the gaps manually or use system estimates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26791e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26791e75 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26791e75 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26791e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26791e75 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26791e75 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26791e75 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

You can attach energy use records or procurement datasets to carbon footprint records to get a single carbon footprint of an asset, a set of assets, or a set of business activities. For example, you can roll up all energy use records for an asset into a single carbon footprint record for the calendar or fiscal year.

For example, using this flexibility, you can create:

- Carbon footprint records that are the sum of a single asset for a given year
- A single carbon footprint for multiple years and assets across any period
- A single carbon footprint that summarizes multiple procurement datasets

When you attach energy use records to a carbon footprint record, the scope 1, 2, and 3 calculations of the energy use records automatically total to a value shown in the carbon footprint record. You can manually enter supplemental scope 1 emissions, scope 2 market emissions, scope 2 location emissions, and scope 3 emissions on all carbon footprint record types. You can manually adjust supplemental emissions for factors that aren’t indicated on the record types. And you can use Flow Builder to populate data in supplemental fields based on custom calculations.

Record locking prevents the carbon footprint record, and all the energy use records associated with the record, from being recalculated during updates to Net Zero Cloud. You can unlock the records later.

By default, energy use records or procurement datasets are locked when related carbon footprint records are locked, which prevents the data on the carbon footprint record from going out of sync. In the list of energy use records, locked energy use records appear with the EUR Locked checkbox.

Your carbon footprint record can go out of sync with the associated energy use records, for example, when emissions factors change. You can use Recalculate to force a full recalculation of all energy use records associated with the carbon footprint record, unless the records are manually locked.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note When you create a new commercial building record, or when you remove the total building floor area or occupied building floor area values from an existing record, those fields are initialized from the organization asset record.

- **[Stationary Asset Carbon Footprint Calculation](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_stationary_asset_carbon_footprints.htm&release=264.0.0&type=5)**  
    Calculate total carbon emissions and other environmental attributes from stationary assets. Carbon footprints quantify the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO2e). Carbon footprints also quantify various aspects of the energy performance of the asset.
- **[Vehicle Asset Carbon Footprint Calculation](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_vehicle_asset_carbon_footprints.htm&release=264.0.0&type=5)**  
    Calculate the total carbon emissions from vehicles. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO2e).
- **[Scope 3 Carbon Footprint Calculation](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_scope3_carbon_footprints.htm&release=264.0.0&type=5)**  
    Calculate total carbon emissions from scope 3 activities. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO2e).
- **[Waste Footprint Calculation](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_waste_footprints.htm&release=264.0.0&type=5)**  
    Calculate aggregated waste and carbon emissions from waste generated either as part of operations or during the end-of-life of a product.

#### See Also

- [Manage Carbon Accounting](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_process.htm&release=264.0.0&type=5 "Boost productivity and manage your carbon accounting projects by using Net Zero Cloud.")