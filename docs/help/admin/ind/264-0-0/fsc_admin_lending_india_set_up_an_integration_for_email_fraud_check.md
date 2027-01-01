---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6ae51bd8bc05d2ed051a3dc306750530ceba641e8c44dd0e8c1bcf9e899027f
title: Set up an integration for Email Fraud Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_lending_india_set_up_an_integration_for_email_fraud_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_lending_india_set_up_an_integration_for_email_fraud_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e54f38c256c4329858097084359a0c05d7db993068b3958acb06d7b9e1db71fd
description: Set up an integration to check the applicant’s email for any signs of fraud or suspicious activity.
products:
  - Financial Services
release: "264"
---
# Set up an integration for Email Fraud Check

Set up an integration to check the applicant’s email for any signs of fraud or suspicious activity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224860e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224860e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224860e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224860e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224860e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enterintegration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaEmailFraudCheckIntegDefas the integration definition name.
    4. For the external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For the action, select the method or the operation of the service provider API to be called to match the address of the party profile with the address in Aadhaar.
    6. Select **DigitalLendingIndia\_EmailFraudCheckInput** as the input processor.
    7. Select **DigitalLendingIndia\_EmailFraudCheckOutput**as the output processor.
    
    This integration definition is automatically invoked during the identity verification stage of the party profile, provided a stage transition plan is configured for the party profile record stages in Stage Management. See [Create a Stage Management Configuration for Party Profile Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_party_profile_stages.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of a party profile record in a loan origination workflow.").
    
    The DigitalLendingIndia\_EmailFraudCheckInput input processor calls these data mappers.
    
    - DigitalLendingIndiaEmailFraudCheck
    - DigitalLendingIndiaCreatePartyIdentityVerf
    - DigitalLendingIndiaGenPANAdvncdAuthRqstBody
    
    To prepare the input in a format as expected by the external service API to check the email for fraud, configure the cloned copy of the DigitalLendingIndiaGenPANAdvncdAuthRqstBody data mapper.
    
    The DigitalLendingIndia\_EmailFraudCheckOutput output processor calls these data mappers.
    
    - DigitalLendingIndiaGetPartyProfileAccount
    - DigitalLendingIndiaUpdateVIdEntities
3. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Party Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&release=264.0.0&type=5 "Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.")