---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50d06741164e6baf72812dce8662307087ce2ccb85f5c9fbce9ff1794cf6a31b
title: Set Up Integrations to Initiate the Video Know Your Customer (Video KYC) Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integrations_initiate_video_know_your_customer_video_kyc_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integrations_initiate_video_know_your_customer_video_kyc_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95029a8a5dfbb24783d4836f6808c2d826f552be8e6b81fa7325a04fa2543035
description: Set up integrations to verify the identity of your loan applicants through a live video interaction with a KYC provider.
products:
  - Financial Services
release: "264"
---
# Set Up Integrations to Initiate the Video Know Your Customer (Video KYC) Process

Set up integrations to verify the identity of your loan applicants through a live video interaction with a KYC provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d313838e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d313838e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d313838e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d313838e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d313838e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. To generate the session token for the Video KYC process, create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaVKYCGenerateSessionTokenIntegDef integration as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to generate a session token for the Video KYC process.
    6. Select **DigitalLendingIndiaVideoKYCGenSessionTknInput** as the input processor.
    
    The DigitalLendingIndiaExecuteVKYCGenerateSessionToken integration procedure from the DigitalLendingIndiaInitiateVideoKYC Omniscript invokes this integration definition. It’s triggered when a user initiates the KYC process on the flexi page of the party profile.
    
    To prepare the input in a format as expected by the external service API for generating a Video KYC session token, configure the cloned copy of the DigitalLendingIndiaVideoKYCGenSessionTknInput input processor.
3. Save your changes and activate the integration definition.
4. To generate the transaction ID for the Video KYC session, create another integration definition.
    
    1. Select **External Services Defined** as the type.
    2. Enter DigitalLendingIndiaVKYCAddNewCustomerIntegDef as the integration definition name.
    3. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For action, select the method or the operation of the service provider API to be called to generate the transaction ID for the Video KYC session.
    5. Select **DigitalLendingIndiaVKYCAddNewCustomerInput** as the input processor.
    
    The DigitalLendingIndiaExecuteVKYCAddNewCustomer integration procedure from the DigitalLendingIndiaInitiateVideoKYC Omniscript invokes this integration definition. It’s triggered when a user initiates the KYC process on the flexi page of the party profile.
    
    The DigitalLendingIndiaVKYCAddNewCustomerInput input processor calls the DigitalLendingIndiaVideoKYCGenAddNewCustomerRequest Data Mapper.
    
    To prepare the input in a format as expected by the external service API for generating a Video KYC transaction ID, configure the cloned copies of the DigitalLendingIndiaCustomerTokenGenPayload and DigitalLendingIndiaVideoKYCGenAddNewCustomerRequest Data Mappers.
5. Save your changes and activate the integration definition.
6. To generate the customer token for the Video KYC session, create another integration definition.
    
    1. Select **External Services Defined** as the type.
    2. Enter DigitalLendingIndiaVKYCGenerateCustomerTokenIntegDef as the integration definition name.
    3. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For action, select the method or the operation of the service provider API to be called to generate the customer token for the Video KYC session.
    5. Select **DigitalLendingIndiaVideoKYCGenCustTokenInput** as the input processor.
    
    The DigitalLendingIndiaExecuteVKYCGenerateCustomerToken integration procedure from the DigitalLendingIndiaInitiateVideoKYC Omniscript invokes this integration definition. It’s triggered when a user initiates the KYC process on the flexi page of the party profile.
    
    The DigitalLendingIndiaVideoKYCGenCustTokenInput input processor calls the DigitalLendingIndiaGenCustomerTokenRqst Data Mapper.
    
    To prepare the input in a format as expected by the external service API for generating a Video KYC customer token, configure the cloned copies of the DigitalLendingIndiaCustomerTokenGenPayload and DigitalLendingIndiaVideoKYCGenCustTokenInput Data Mappers.
7. Save your changes and activate the integration definition.
8. To generate the web link for the video KYC session, create another integration definition.
    
    1. Select **External Services Defined** as the type.
    2. Enter DigitalLendingIndiaVKYCGenerateWebLinkIntegDef as the integration definition name.
    3. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For action, select the method or the operation of the service provider API to be called to generate the web link for the Video KYC session.
    5. Select **DigitalLendingIndiaVideoKYCGenWebLinkInput** as the input processor.
    
    The DigitalLendingIndiaExecuteVKYCGenerateWebLink integration procedure from the DigitalLendingIndiaInitiateVideoKYC Omniscript invokes this integration definition. It’s triggered when a user initiates the KYC process on the flexi page of the party profile.
    
    The DigitalLendingIndiaVideoKYCGenWebLinkInput input processor calls the DigitalLendingIndiaVideoKYCGenWebLinkRqst Data Mapper.
    
    To prepare the input in a format as expected by the external service API for generating the Video KYC web link, configure the cloned copies of the DigitalLendingIndiaVideosKYCWebLinkGenPayload and DigitalLendind gIndiaVideoKYCGenWebLinkRqst Data Mappers.
9. Save your changes and activate the integration definition.