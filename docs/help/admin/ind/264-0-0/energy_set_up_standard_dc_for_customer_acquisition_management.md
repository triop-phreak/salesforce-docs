---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b162f73c56e40ab1a2c0a165df59fe47c1a281ad34a96af7aafdfae315310b6
title: Set Up Standard Digital Commerce for Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_standard_dc_for_customer_acquisition_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_standard_dc_for_customer_acquisition_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c51861e37ea2388249262c877b1a46c8191c26512c5b7ad1884dc8542ee2b81a
description: To set up Standard Digital Commerce (DC) for Customer Acquisition Management, enable Standard Digital Commerce and configure permissions for site guest users.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Standard Digital Commerce for Customer Acquisition Management

To set up Standard Digital Commerce (DC) for Customer Acquisition Management, enable Standard Digital Commerce and configure permissions for site guest users.

Before You Begin

If you haven't already done so, [Set Up Customer Acquisition Management](https://help.salesforce.com/s/articleView?id=ind.energy_t_get_started_with_customer_acquisition_managementfor_energy_and_utilities_290229.htm&release=264.0.0&type=5 "Setting up the Customer Acquisition Management application for Energy & Utilities Cloud requires that you configure your Salesforce Org, download and deploy application components, and configure permissions."). Then, run these EPC jobs:

- [Install Default Pricing Plan Data](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_pricing_plan_data.htm&type=5&language=en_US)
- [Create Default Pricing Variables and Bindings](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_pricing_variables_and_bindings.htm&type=5&language=en_US)
- [Install Default Vlocity Objects and Layouts](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Standard Digital Commerce has usage considerations and restrictions. To learn more, visit [Usage Considerations](https://developer.salesforce.com/docs/industries/cme/guide/comms-sdc-usage-considerations.html).

## Enable Standard Digital Commerce for Customer Acquisition Management

Enable Standard Digital Commerce (DC) and configure permissions for the guest user.

1. [Before You Begin](https://developer.salesforce.com/docs/industries/cme/guide/comms-before-you-begi.html)
2. [Enable Standard Digital Commerce APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-enable-standard-digital-commerce.html).
3. [Run Admin Jobs for Standard Digital Commerce](https://developer.salesforce.com/docs/industries/cme/guide/comms-run-admin-jobs-for-sdc.html).
4. [Enable Apex Classes and Sharing Rules for Guest User](https://developer.salesforce.com/docs/industries/cme/guide/comms-enabling-apexclasses-sharingrules-for-guest.html).

## Consider Updating Organization-Wide Defaults for Standard Digital Commerce

Consider updating these organization-wide defaults to ensure customers have access to the records and OmniStudio components used by Standard Digital Commerce (DC).

These are suggestions only—some organizations have different security model requirements. Check with your system administrator or implementation partner for help and advice about sharing settings.

1. Go to **Setup**.
2. Search for Sharing Settings in the Quick Find box.
3. Click **Sharing Settings**.
4. Click **Edit**.
5. Make these changes to the organization-wide default settings:
    1. Account and Contract
        
        Internal: Public Read/Write
        
        External: Public Read/Write
    2. CahcedAPIResponse
        
        Internal: Public Read/Write
        
        External: Public Read/Write
    3. Omni UI Card
        
        Internal: Public Read/Write
        
        External: Public Read/Write
    4. Omni Process
        
        Internal: Public Read/Write
        
        External: Public Read/Write
    5. Omni Data Transformation
        
        Internal: Public Read/Write
        
        External: Public Read/Write
6. Save your changes.

## Configure Object Access and Custom Setting Definitions for Standard Digital Commerce Users

Configure guest user profiles to use Standard Digital Commerce with Customer Acquisition Management.

1. Grant Read and Create permissions to the VEE Digital Sales profile for these objects:
    1. Accounts
    2. Orders
    3. Premises
    4. Service Points
    5. Assets
2. Add the sfiEnergyCAMModifiedProductsCode Custom Setting Definition to the VEE Digital Sales Profile of the VEE Digital Sales Site Guest User.
    1. Go to Setup.
    2. In the Search Setup box, search VEE Digital, and click **VEE Digital Sales Site Guest User**.
    3. In the User Detail section of the VEE Digital Sales Site Guest User page, click **VEE Digital Sales Profile**.
    4. In Enabled Custom Setting Definitions Access, click **Edit**.
    5. Add sfiEnergyCAMModifiedProductsCode to the Enabled Custom Setting Definitions column, then save your changes.

## Create Sharing Rules for the VEE Digital Sales User

Create these sharing rules to grant the VEE Digital Sales User access to records used in Standard Digital Commerce.

Create the following sharing rules for the VEE Digital Sales Site Guest User:

- Decision Matrix Sharing Rule
- Omni UI Card Sharing Rule
- Omni Process Sharing Rule
- Omni Data Transformation Sharing
- Account Sharing Rule
- Product Sharing Rule
- Context Dimension Sharing Rule
- Context Mapping Sharing Rule
- Pricing Variable Sharing Rule
- API MetaData Sharing Rule
- Product Child Item Sharing Rule
- Context Scope Sharing Rule
- Charge Measurement Sharing Rule

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. For a sharing rule in the Sharing Settings list, click **New**. For example, for Decision Matrix Sharing Rule, click **New**.
3. In the Step 1: Rule Name section, enter a Label and Rule Name.
4. Select the following field details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19930e535">Rule Type</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19930e538">Criteria</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19930e541">Share With</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19930e544">Access Level</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19930e535 ">







                      Guest user access, based on criteria</td>

                    <td data-label="Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d19930e538 ">
                      <p>Field: Created By ID</p>
                      <p>Operator: Not Equal To</p>
                      <p style="margin-bottom:0;">Value: Null</p>
                    </td>

                    <td data-label="Share With" class="slds-cell-wrap" style="vertical-align:top;" headers="d19930e541 ">VEE Digital Sales Site Guest User</td>

                    <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19930e544 ">Read Only</td>

                  </tr>
                </tbody>
              </table>
5. Repeat steps 2 to 4 for all the sharing rules listed above.