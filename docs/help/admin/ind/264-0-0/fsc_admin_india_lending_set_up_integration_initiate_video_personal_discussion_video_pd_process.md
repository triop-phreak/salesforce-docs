---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3164a31356239d9a08981569b6d76a1e77ffc60de54121f7a5a239642f1657d6
title: Set Up an Integration to Initiate the Video Personal Discussion (Video PD) Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_initiate_video_personal_discussion_video_pd_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_initiate_video_personal_discussion_video_pd_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ab552a6be908c3510749d6a0b928a893d78772a177c3d582b3013c087938b99
description: Set up integrations to conduct a detailed personal discussion with your loan applicants through a video interaction. Use this process to assess the applicant’s intent, creditworthiness, and to clarify any details regarding the loan application.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration to Initiate the Video Personal Discussion (Video PD) Process

Set up integrations to conduct a detailed personal discussion with your loan applicants through a video interaction. Use this process to assess the applicant’s intent, creditworthiness, and to clarify any details regarding the loan application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d259732e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259732e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259732e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259732e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259732e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. To generate the session token for the Video PD process, create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaVPDGenerateSessionTokenIntegDef as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to generate a session token for the Video PD process.
    6. Select **DigitalLendingIndiaVideoPDGenerateSessionTokenInput** as the input processor.
    
    The DigitalLendingIndiaInitiateVideoPD integration procedure from the DigitalLendingIndiaGenerateVideoPDWebLink Omniscript invokes this integration definition. It’s triggered when a user initiates the Video PD process for a loan applicant on the flexi page of the application form during the underwriting stage.
    
    To prepare the input in a format as expected by the external service API for generating a Video PD session token, configure the cloned copy of the DigitalLendingIndiaVideoPDGenerateSessionTokenInput input processor.
3. Save your changes and activate the integration definition.
4. To generate the transaction ID for the Video PD session, create another integration definition.
    
    1. Select **External Services Defined** as the type.
    2. Enter DigitalLendingIndiaAddVPDCustomerIntegDef as the integration definition name.
    3. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For action, select the method or the operation of the service provider API to be called to generate the transaction ID for the Video PD session.
    5. Select **DigitalLendingIndiaPrepareApplntDetailsForVideoPD** as the input processor.
    
    The DigitalLendingIndiaGenerateTrxnIDForVideoPDWebLink integration procedure from the DigitalLendingIndiaGenerateVideoPDWebLink Omniscript invokes this integration definition. It’s triggered when a user initiates the Video PD process for a loan applicant on the flexi page of the application form during the underwriting stage.
    
    The DigitalLendingIndiaPrepareApplntDetailsForVideoPD input processor calls the DigitalLendingIndiaGetApplicantInfo Data Mapper.
    
    To prepare the input in a format as expected by the external service API for Video PD, configure the cloned copies of the DigitalLendingIndiaAddNewCustomerGeneratePayload and DigitalLendingIndiaGetApplicantInfo Data Mappers.
5. Save your changes and activate the integration definition.
6. To generate the customer token for the Video PD session, create another integration definition.
    
    1. Select **External Services Defined** as the type.
    2. Enter DigitalLendingIndiaVPDGenerateCustomerTokenIntegDef as the integration definition name.
    3. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For action, select the method or the operation of the service provider API to be called to generate the customer token for the Video PD session.
    5. Select **DigitalLendingIndiaVideoKYCGenCustTokenInput** as the input processor.
    
    The DigitalLendingIndiaExecuteVKYCGenerateCustomerToken integration procedure from the DigitalLendingIndiaGenerateVideoPDWebLink Omniscript invokes this integration definition. It’s triggered when a user initiates the Video PD process for a loan applicant on the flexi page of the application form during the underwriting stage.
    
    The DigitalLendingIndiaVideoKYCGenCustTokenInput input processor calls the DigitalLendingIndiaGenCustomerTokenRqst Data Mapper.
    
    To prepare the input in a format as expected by the external service API for generating the Video PD customer token, configure the cloned copies of the DigitalLendingIndiaCustomerTokenGenPayload and DigitalLendingIndiaGenCustomerTokenRqst Data Mappers.
7. Save your changes and activate the integration definition.
8. To generate the web link for the Video PD session, create an integration definition.
    
    1. Select **External Services Defined** as the type.
    2. Enter DigitalLendingIndiaGenerateVPDWebLinkIntegDef as the integration definition name.
    3. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For action, select the method or the operation of the service provider API to be called to generate the web link for the Video PD session.
    5. Select **DigitalLendingIndiaPrepareWebLinkDetailsVideoPD** as the input processor.
    
    The DigitalLendingIndiaGenerateWebLinkVideoPD integration procedure from the DigitalLendingIndiaGenerateVideoPDWebLink Omniscript invokes this integration definition. It’s triggered when a user initiates the Video PD process for a loan applicant on the flexi page of the application form during the underwriting stage.
    
    The DigitalLendingIndiaPrepareWebLinkDetailsVideoPD input processor calls the DigitalLendingIndiaVideoKYCGenWebLinkRqst Data Mapper.
    
    To prepare the input in a format as expected by the external service API for generating Video PD web link, configure the cloned copies of the DigitalLendingIndiaVideosKYCWebLinkGenPayload and DigitalLendingIndiaVideoKYCGenWebLinkRqst Data Mappers.
9. Save your changes and activate the integration definition.