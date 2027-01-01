---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 663d43e998910c2f2259da4b8ae39edc1c17cd3a666a8e743193dd1f2a91edce
title: Add a Record for a Stationary Asset Environmental Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_building_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_building_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2c029e47c0b241369bc5cb99aeb2dd8a153a22c45097dbd764e362406fccb8e
description: A building asset, such as an office building, data center, or warehouse, is considered a stationary asset environmental source. For energy use records and carbon footprint records, a stationary asset is categorized as a commercial building or a data center. You can also include residential, multifamily, and industrial buildings under the commercial building category.
products:
  - Net Zero
release: "264"
---
# Add a Record for a Stationary Asset Environmental Source

A building asset, such as an office building, data center, or warehouse, is considered a stationary asset environmental source. For energy use records and carbon footprint records, a stationary asset is categorized as a commercial building or a data center. You can also include residential, multifamily, and industrial buildings under the commercial building category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42549e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42549e72 ">To enter and modify stationary asset environmental source data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42549e72 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span> Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before adding a stationary asset environmental source, the stationary asset environmental source record type must be mapped to the picklist value in the corresponding configuration object. See [Set Up Record Types for Net Zero Cloud](https://help.salesforce.com/articleView?id=netzero_setup_record_types.htm&language=en_US).

1. From the App Launcher, find and select **Stationary Asset Environmental Source**.
2. Click **New**.
3. Select a record type, and click **Next**.
4. Enter a name for the asset.
5. Select the account name of the company, its subsidiary, or its business unit.
    
    If you’re accounting for multiple companies in your organizational structure, specifying the account name for an emissions source helps to consolidate emissions from a particular operation.
6. Select the asset type.
7. If the asset is company owned, select **Company-Owned Asset**.
    
    This value affects how Net Zero Cloud calculates scope 1 and scope 2 emissions. By default, if an asset is company-owned, it’s a scope 1 emissions source. Otherwise, it’s scope 2. You can [override the Default Scope Allocation](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_to_override_default_scope_allocation.htm&release=264.0.0&type=5 "For each energy consumption record, a default scope is allocated for the emissions based on the fuel type and asset ownership for stationary assets.").
8. To override the default GHG Protocol scope assignments for all fuel types, select the carbon emissions scope allocation record.
    
    See [How to Override the Default Scope Allocation](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_to_override_default_scope_allocation.htm&release=264.0.0&type=5 "For each energy consumption record, a default scope is allocated for the emissions based on the fuel type and asset ownership for stationary assets.").
9. Select an environmental risk.
    
    The environmental risk value is carried over to the Stationary Asset Water Activity record related to this asset record.
10. Select values for the emissions factors that you want to calculate.
    
    1. To calculate emissions from the asset’s electricity use using location-based accounting, select a value for the electricity emissions factor.
    2. To calculate emissions from the asset’s electricity use using market-based accounting, select a value for the market-based electricity emissions factor.
    3. To get emissions factors from the use of other fuel types, select a value for the other emissions factors.
    4. To calculate emissions based on the refrigerant values, select a value for the refrigerant emissions factor.
    5. To calculate greenhouse gas emissions over the electricity's full lifecycle, select an electricity lifecycle emissions factor set. This factor set includes emissions from production and losses during the transmission and distribution of each kilowatt-hour (kWh) of electricity.
    6. To calculate emissions over the full fuel lifecycle for fuels other than electricity, from extraction to end-of-life, select an other lifecycle emission factor set.
    7. To associate the emissions factors for scope 3 waste handling with the environmental source, select a value for waste disposal emissions factors set.
    
    The emissions factors carry over to the energy use records that you create and relate to this asset record.
11. Select a business region.
    
    Your selection determines the filters in the Climate Action Dashboard (CRM Analytics dashboard).
12. If needed, enter information for the optional fields.
    
    The total building floor area and occupied building floor area carry over to the carbon footprint and energy use records that you create and associate with this asset record. These values are used for determining building energy intensity and for filling data gaps.
13. Save your changes.

- **[Create a Stationary Asset Annual Fact Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_stationary_asset_annual_fact.htm&release=264.0.0&type=5)**  
    Create a record for the stationary assets and their types, which is used to hold information linked to the asset and helps to quantify the related intensity of resource consumption.
- **[Create an Environmental Risk Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_environmental_risk_record.htm&release=264.0.0&type=5)**  
    Create a record for the risk that environmental resources create for your organization.
- **[How to Override the Default Scope Allocation](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_to_override_default_scope_allocation.htm&release=264.0.0&type=5)**  
    For each energy consumption record, a default scope is allocated for the emissions based on the fuel type and asset ownership for stationary assets.