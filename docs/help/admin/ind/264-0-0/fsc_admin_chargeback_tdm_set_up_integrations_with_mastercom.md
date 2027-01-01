---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6027cfaeed89d0790dcfd5bce94be6118d061aa55e3da1bcd08ba5aa6e4334dd
title: Set Up Integrations with Mastercom® for Chargebacks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_set_up_integrations_with_mastercom.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_with_mastercom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1729fe24f8f030ecebda719f3762814b026e7a8a47d87402980a9ea6d302ed2a
description: Use integration definitions to specify the details of how Salesforce integrates with Mastercom to initiate chargebacks for transaction disputes. Create integration definitions to call the Mastercom APIs.
products:
  - Financial Services
release: "264"
---
# Set Up Integrations with Mastercom® for Chargebacks

Use integration definitions to specify the details of how Salesforce integrates with Mastercom to initiate chargebacks for transaction disputes. Create integration definitions to call the Mastercom APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159672e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159672e69 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159672e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159672e69 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159672e69 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Integrate with Mastercom APIs to ensure that chargebacks are initiated and processed promptly, which is essential for meeting regulatory and card scheme guidelines. This integration reduces any swivel chair typically associated with the chargeback process. The APIs provide real-time access to transaction and dispute data so that issuers and acquirers can receive instant notifications about chargeback statuses and required actions.

1. To search for and retrieve the information about a disputed transaction from the Mastercom system, create an integration definition.
    
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you [create a stage management plan for initiating chargeback](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_orchestrate_stage_management_plan_initiating_chargeback.htm&type=5&language=en_US).
    3. Search for and select **disputemanagement.ThirdPartyMastercomSearchTransaction\_V1** as the apex class.
    4. Enter the name of the named credential that you created for Mastercom.
    5. Enter the Mastercom consumer key.
        
        You can retrieve the Mastercom consumer key from the Mastercard developer portal.
    6. Enter the certificate name containing the Mastercom consumer secret.
    7. Search for and select **FSCTxnDisputeMgmt\_ThirdPartyMastercomTrxnSearchInputProcessor** as the input integration procedure name.
    8. Search for and select **FSCTxnDisputeMgmt\_ThirdPartyMastercomTrxnSearchOutputProcessor** as the output integration procedure name.
    9. Enter comma-separated dispute item status values.
        
        For example, Closed,Aborted. If the status of the dispute item is either Closed or Aborted, this integration definition prevents the API call to Mastercom.
    
    Here’s a sample integration definition to search and retrieve the information about a disputed transaction from the Mastercom system.![serach transaction sample integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/search_transaction_integ_def.png)
2. To create a claim for the disputed transaction, create another integration definition.
    
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you [create a stage management plan for initiating chargeback](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_orchestrate_stage_management_plan_initiating_chargeback.htm&type=5&language=en_US).
    3. Search for and select **disputemanagement.ThirdPartyMastercomCreateClaim\_V1** as the apex class.
    4. Enter the name of the named credential that you created for Mastercom.
    5. Enter the Mastercom consumer key.
        
        You can retrieve the Mastercom consumer key from the Mastercard developer portal.
    6. Enter the certificate name containing the Mastercom consumer secret.
    7. Search for and select **FSCTxnDisputeMgmt\_ThirdPartyMastercomCreateClaimInputProcessor** as the input integration procedure name.
    8. Enter comma-separated dispute item status values.
        
        For example, Closed,Aborted. If the status of the dispute item is either Closed or Aborted, this integration definition prevents the API call to Mastercom.
    
    Here’s a sample integration definition to create a claim for the disputed transaction.![create claim sample integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/create_claim_integ_def.png)
3. To retrieve the clearing details of the disputed transaction that’s associated with the claim, create another integration definition.
    
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you [create a stage management plan for initiating chargeback](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_orchestrate_stage_management_plan_initiating_chargeback.htm&type=5&language=en_US).
    3. Search for and select **disputemanagement.ThirdPartyMastercomTrxnClearing\_V1** as the apex class.
    4. Enter the name of the named credential that you created for Mastercom.
    5. Enter the Mastercom consumer key.
        
        You can retrieve the Mastercom consumer key from the Mastercard developer portal.
    6. Enter the certificate name containing the Mastercom consumer secret.
    7. Search for and select **FSCTxnDisputeMgmt\_ThirdPartyMastercomTrxnClearingOutputProcessor** as the output integration procedure name.
    8. Enter comma-separated dispute item status values.
        
        For example, Closed,Aborted. If the status of the dispute item is either Closed or Aborted, this integration definition prevents the API call to Mastercom.
    
    Here’s a sample integration definition to retrieve the clearing details of the disputed transaction that’s associated with the claim.![retrieve claim details sample integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/retrieve_clearning_details_integ_def.png)
4. To retrieve the authorization details of the disputed transaction that’s associated with the claim, create another integration definition.
    
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you [create a stage management plan for initiating chargeback](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_orchestrate_stage_management_plan_initiating_chargeback.htm&type=5&language=en_US).
    3. Search for and select **disputemanagement.ThirdPartyMastercomTrxnAuthorization\_V1** as the apex class.
    4. Enter the name of the named credential that you created for Mastercom.
    5. Enter the Mastercom consumer key.
        
        You can retrieve the Mastercom consumer key from the Mastercard developer portal.
    6. Enter the certificate name containing the Mastercom consumer secret.
    7. Search for and select **FSCTxnDisputeMgmt\_ThirdPartyMastercomTrxnAuthOutputProcessor** as the output integration procedure name.
    8. Enter comma-separated dispute item status values.
        
        For example, Closed,Aborted. If the status of the dispute item is either Closed or Aborted, this integration definition prevents the API call to Mastercom.
    
    Here’s a sample integration definition to retrieve the authorization details of the disputed transaction that’s associated with the claim.![retrieve authorization details sample integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/retrieve_auth_details_integ_def.png)
5. To create a chargeback for the disputed transaction that’s associated with the claim, create another integration definition with these details.
    
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you [create a stage management plan for initiating chargeback](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_orchestrate_stage_management_plan_initiating_chargeback.htm&type=5&language=en_US).
    3. Search for and select **disputemanagement.ThirdPartyMastercomCreateChargeback\_V1** as the apex class.
    4. Enter the name of the named credential that you created for Mastercom.
    5. Enter the Mastercom consumer key.
        
        You can retrieve the Mastercom consumer key from the Mastercard developer portal.
    6. Enter the certificate name containing the Mastercom consumer secret.
    7. Search for and select **FSCTxnDisputeMgmt\_ThirdPartyMastercomCreateChargebackInputProcessor** as the input integration procedure name.
    8. Enter comma-separated dispute item status values.
        
        For example, Closed,Aborted. If the status of the dispute item is either Closed or Aborted, this integration definition prevents the API call to Mastercom.
    
    Here’s a sample integration definition to create a chargeback for the disputed transaction that’s associated with the claim.![create chargeback sample integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/create_chargeback_integ_def.png)
6. Save your changes and activate the integration definitions.