---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0963d1c02ca92818b4471cc8733a9ef33ba913ed51d65e74acaa361abe58d8d6
title: Set Up an Integration for Permanent Account Number (PAN) Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_permanent_account_number_pan_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_permanent_account_number_pan_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73f6292aa83f3af4e2a2d5ee85b05b4e12579acf11a904fee1d658ed14a8d908
description: Set up an integration to retrieve the name of the PAN holder by using their PAN. Use the retrieved name in the name match integration to verify the identity of the applicant.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Permanent Account Number (PAN) Authentication

Set up an integration to retrieve the name of the PAN holder by using their PAN. Use the retrieved name in the name match integration to verify the identity of the applicant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156423e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156423e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156423e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156423e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156423e72 ">
              <p>OmniStudio Admin</p>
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
    3. Enter DigitalLendingIndiaPanAuthenticationIntegDef as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to authenticate the validity and existence of PAN.
    6. Select **DigitalLendingIndia\_PANAuthenticationRequest** as the input processor.
    7. Select **DigitalLendingIndia\_PANAuthenticationResponse** as the output processor.
    8. Select **Manual** as the integration execution mode.
    9. Turn on Integration Ochestrator.
    10. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard.
        
        Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    11. Select **Manual** as the integration execution mode.
3. Save your changes and activate the integration definition.