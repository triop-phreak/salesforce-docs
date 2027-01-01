---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1e0c1fdfc8beaaaecb6e2e2bebf70c57f1025b3a18e9bc0484bde02cbfd2778
title: Identify and Apply Correct Emissions Factors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_identify_apply_correct_emissions_factors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_identify_apply_correct_emissions_factors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c54529b5bdcb3d5aee88cbad87b802a45ecd63575d6485190d03a02fa571e60c
description: For companies that have multiple emissions factors over multiple years, finding the right emissions factors for stationary asset energy use can be difficult. You can quickly find the matching emissions factor records based on certain criteria such as the reporting year, country, zip code, and fuel type.
products:
  - Net Zero
release: "264"
---
# Identify and Apply Correct Emissions Factors

For companies that have multiple emissions factors over multiple years, finding the right emissions factors for stationary asset energy use can be difficult. You can quickly find the matching emissions factor records based on certain criteria such as the reporting year, country, zip code, and fuel type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25348e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25348e82 ">To enter and modify stationary asset energy use data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25348e82 ">
              <p><span>Net Zero Cloud</span> Manager permission set</p>
              <p>OR</p>
              <p><span>Net Zero Cloud</span> Admin permission set</p>
              <p>OR</p>
              <p><span>Net Zero Cloud</span> Light permission set</p>
              <p>And</p>
              <p style="margin-bottom:0;">Einstein for <span>Net Zero Cloud</span> User permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25348e82 ">To view the Connect Emissions Factor action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25348e82 ">Use Einstein for Carbon Accounting</td>

          </tr>
        </tbody>
      </table>

To see finding the right emissions factors for stationary asset energy use in action, check out this video.

Confirm that your Salesforce admin set up Einstein Generative AI for Net Zero Cloud. See [Enable Einstein for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_einstein_settings_for_netzero.htm&language=en_US).

1. From the App Launcher, find and select **Stationary Asset Energy Use**.
2. Select the stationary asset energy use record for which you want to match an emissions factor.
3. From the actions menu, select **Connect Emissions Factor**.
4. Based on the fuel type, select emissions factor type and click **Next**.
    
    - If the fuel type is electricity, the emission factors appear based on these criteria from the stationary asset or the energy use records:
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note The reporting year is calculated based on the reporting start date and end date.
        
        - Asset's country
        - Stationary asset energy use reporting year, where the emission factor's update year is the same as or the closest to the reporting year
        - Emissions factor type, to specify whether you are looking for location-based or market-based or location and market-based emissions factors
        - Asset's zipcode and or state if the asset is in the US
    - If the fuel type is refrigerant, the emissions factors appear based on the reporting year and refrigerant name, where the emissions factor update year is the same as or closest to the reporting year.
    - If the fuel type isn’t electricity or refrigerant, the emissions factors appear based on the carbon accounting reporting year and stationary asset energy use fuel type matching the other emissions factor set item fuel type, where the emissions factor update year is the same as or closest to the reporting year.
5. Select an emissions factor and click **Connect**.
    
    The emissions factor is added to the stationary asset energy use record.