---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e33e192a2973596a1a1ab9f7e4e628bf52de9d30a166b61e15eb9249cd7846a0
title: Clone the Omniscript for the Report First Notice of Loss for Homeowners Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_home_fnol_clone_activate_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_clone_activate_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c68c46bb8bb2434cf97656fe6ed2d2ab6aaa52d190b20ee100c4815a8f1d24b1
description: Give your users a guided path for completing the request intake process in the Report First Notice of Loss for Homeowners service process. Use the Omniscript as it is, or customize it to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Omniscript for the Report First Notice of Loss for Homeowners Service Process

Give your users a guided path for completing the request intake process in the Report First Notice of Loss for Homeowners service process. Use the Omniscript as it is, or customize it to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148935e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148935e69 ">To clone the Report First Notice of Loss for Homeowners Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148935e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omniscripts**.
    
    Wait a few moments for the Omniscripts list view to appear.
2. Select **FSCINS/FNOLHomeOwnersInsurance**.
3. Click **New Version**.
4. To enable your reps to use Google Maps to find locations on a map, set up Google API keys.
    
    To generate the required Google Maps API key, see [Google Maps Platform Documentation](https://developers.google.com/maps/get-started).
5. Use the Find in page bar to search for the EnterIncidentDetails step.
6. Locate the Type Ahead Block component for the address that you want to enable the functionality for, and open its Properties.
7. Enter the API Key in the Google Maps API Key field that you created.
8. Select the country.
9. Similarly, enable Google Maps integration for these components on other pages where location is captured.
    1. Insured Party Location: Find the location type ahead block under the Insured Party Location section and update the API key.
    2. Third Party Property Location: Inside the Add Property edit block under the Other Party Detail step, find the location type ahead block and update the API key.
10. Click **Activate Version**.
    
    If the API key is missing or invalid, users must manually enter the location data.