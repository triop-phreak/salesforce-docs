---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7da3fe75c6fd7f01bd28ec74a2c837f8a4425147fd9cf872958b2fdafae58af5
title: Assign Permissions to the Provider Experience Cloud Site Guest User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_set_guest_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_guest_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1f6e88cada5295b4ead9b77f48d6dd754756a4fd112f1ac1b3cc9fddf9bafdc
description: Help guest users such as new or peer providers to complete the registration or nomination process by assigning the required permissions to the guest user profile for your provider portal. Guest users can then access the unauthenticated Join Our Network page of the portal and can complete the required processes without logging in.
products:
  - Health
release: "264"
---
# Assign Permissions to the Provider Experience Cloud Site Guest User Profile

Help guest users such as new or peer providers to complete the registration or nomination process by assigning the required permissions to the guest user profile for your provider portal. Guest users can then access the unauthenticated Join Our Network page of the portal and can complete the required processes without logging in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
                Health Cloud for Experience Cloud Sites</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d202720e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202720e66 ">To set up the guest user profile for an experience cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202720e66 ">
              <p>Create and Set Up Experiences AND View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Provider Network Management for Experience Cloud Sites permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202720e66 ">To edit object and field permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202720e66 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, under Digital Experiences, click **All Sites**.
2. Click **Builder** next to your Experience Cloud site for providers.
3. In the Builder, click **Settings**.
4. From the General settings, select the guest user profile to open the profile overview page in Setup.
5. Click **Edit**, and then in Standard Object Permissions, enable Read access for these objects:
    - Accounts
    - Contacts
    - Omni Data Transformations
    - Omni Data Transformation Items
    - Omni Processes
    - Omni Process Compilations
    - Omni Process Elements
    - Omni UI Cards
6. Enable Read and Create access for the Lead object.
7. Enable the **Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform** general user permission.
8. Save your changes.
    
    Guest users can now complete the registration or nomination process without logging in to the portal.

#### See Also

- [_Salesforce Help_: Configure the Guest User Profile](https://help.salesforce.com/s/articleView?id=platform.rss_config_guest_user_profile.htm&type=5&language=en_US)