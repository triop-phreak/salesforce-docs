---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3cadc3ed8be81a61484e1501d0e4e0630ff496914b7d11984ca92962eb2a2ee
title: Set Up an Integration to Fetch PAN Profile Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_pan_profile_detailed.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_pan_profile_detailed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e63c6cf44447b51a14a4fd6343703e342875b73e9dd7f9466fd4edde44a180d
description: To get the profile details of an applicant from their PAN, set up an integration. This integration definition is automatically invoked when the Party Profile moves from the Initiated to Identity Verification stage through Stage Management.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration to Fetch PAN Profile Details

To get the profile details of an applicant from their PAN, set up an integration. This integration definition is automatically invoked when the Party Profile moves from the Initiated to Identity Verification stage through Stage Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d277025e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d277025e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d277025e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d277025e60 ">To create or update an integration procedure, Data Mapper, or
              Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d277025e60 ">
              <p>OmniStudio Admin permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaPANProfileDetailedIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to get the profile details from the PAN.
    6. Select **DigitalLendingIndia\_PANProfileRequest\_Procedure\_1** as the input processor.
    7. Select **DigitalLendingIndia\_PANProfileResponse\_Procedure\_1** as the output processor.
3. Save your changes, and activate the integration definition.
    
    The DigitalLendingIndia\_PANProfileRequest\_Procedure\_1 input processor calls the DigitalLendingIndiaGetPanAadharDetails Data Mapper.
    
    The DigitalLendingIndia\_PANProfileResponse\_Procedure\_1 input processor calls the DigitalLendingIndiaCreatePartyIdentityVerificationForPANProfile Data Mapper.

#### See Also

- [Example: Stage Management Plan for Party Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&release=264.0.0&type=5 "Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.")