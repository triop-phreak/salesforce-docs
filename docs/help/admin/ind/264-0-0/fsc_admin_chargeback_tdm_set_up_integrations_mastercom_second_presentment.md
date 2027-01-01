---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c103849af29a64a3fa80b1af552c272f08b137d6143009bf0802fa9065d74b5c
title: Set Up Integrations with Mastercom® for Second Presentment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_set_up_integrations_mastercom_second_presentment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_mastercom_second_presentment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11308c0d5a4937b94ba066ba95a9b8ad20e1d58d54ea37cee14d1c3c67409665
description: Transaction Dispute Management uses integration definitions to specify the details of how Salesforce integrates with Mastercom to address the second presentment received in response to a chargeback. Create integration definitions to call the Mastercom APIs.
products:
  - Financial Services
release: "264"
---
# Set Up Integrations with Mastercom® for Second Presentment

Transaction Dispute Management uses integration definitions to specify the details of how Salesforce integrates with Mastercom to address the second presentment received in response to a chargeback. Create integration definitions to call the Mastercom APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135183e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135183e69 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135183e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard OR Financial Services Cloud Extension OR FSC
                Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135183e69 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135183e69 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Integration with Mastercom APIs helps acquirers dispute a chargeback by providing detailed evidence.

1. To retrieve a list of claims from a queue within a date interval, create an integration definition.
    
    1. Select **Java Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you create a stage management plan for initiating chargeback.
    3. Search for and select **disputemanagement.ThirdPartyMastercomQueue\_V1** as the java class.
    4. Enter the name of the named credential that you created for Mastercom.
    5. Enter the Mastercom consumer key.
        
        You can retrieve the Mastercom consumer key from the Mastercard developer portal.
    6. Enter the certificate name containing the Mastercom consumer secret.
    7. For the Dispute Item Second Presentment Status Value attribute, enter Second Presentment Received as the attribute value.
    8. For the Dispute Item Closed Status Value attribute, enter Closed as the attribute value.
    9. For the Dispute Item Rejected Status Value attribute, enter Rejected as the attribute value.
    10. For the Dispute Item Sender Case Filing Status Value attribute, enter Review Pre-Arbitration as the attribute value.
    11. For the Dispute Item Pending Documentation Status Value attribute, enter Submitted as the attribute value.
    
    Here’s a sample integration definition to retrieve a list of claims from a queue within a date interval.![retrieve claim from a queue sample integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/polling_job_integ_def.png)
2. Create a Mastercom queue polling job.
    
    Mastercom pushes the updates related to chargeback and second presentment to multiple queues. Poll the concerned queues to retrieve the information and take appropriate actions. The job runs at scheduled intervals and uses an integration definition to poll the Mastercom queues to retrieve a list of claims from a particular queue.
    
    1. From Setup, in the Quick Find box, enter transaction dispute management, and then select **Transaction Dispute Management Job Schedule.**
    2. Click **Schedule a Job.**
    3. Select how frequently you want this job to poll the Mastercom queues.
    4. Select a start date and start time for the job.
    5. Enter the developer name of the integration definition that you created to retrieve a list of claims from a Mastercom queue.
    6. Click **Schedule.**
3. To retrieve the details of a claim, create another integration definition.
    
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you create a stage management plan for initiating chargeback.
    3. Search for and select **disputemanagement.ThirdPartyMastercomGetClaim\_V1** as the apex class.
    4. Enter the name of the named credential that you created for Mastercom.
    5. Enter the Mastercom consumer key.
        
        You can retrieve the Mastercom consumer key from the Mastercard developer portal.
    6. Enter the certificate name containing the Mastercom consumer secret.
    
    Here’s a sample integration definition to retrieve the details of a claim.![get claim sample integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/get_claim_new_integ_def.png)
4. To retrieve the documents that are associated with any type of chargeback, create another integration definition.
    
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you create a stage management plan for initiating chargeback.
    3. Search for and select **disputemanagement.ThirdPartyMastercomGetChargebackDoc\_V1** as the apex class.
    4. Enter the name of the named credential that you created for Mastercom.
    5. Enter the Mastercom consumer key.
        
        You can retrieve the Mastercom consumer key from the Mastercard developer portal.
    6. Enter the certificate name containing the Mastercom consumer secret.
    
    Here’s a sample integration definition to retrieve the documents that are associated with any type of chargeback.![get document for chargeback sample integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/get_chargeback_doc_new_integ_def.png)
5. To acknowledge the second presentment raised by an acquirer for a chargeback, create another integration definition.
    
    When a second presentment is acknowledged, the claim moves from the IssuerRepresentmentUnworked queue to the IssuerWorked queue.
    
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you create a stage management plan for initiating chargeback.
    3. Search for and select **disputemanagement.ThirdPartyMastercomAcknowledgeChgbk\_V1** as the apex class.
    4. Enter the name of the named credential that you created for Mastercom.
    5. Enter the Mastercom consumer key.
        
        You can retrieve the Mastercom consumer key from the Mastercard developer portal.
    6. Enter the certificate name containing the Mastercom consumer secret.
    
    Here’s a sample integration definition to acknowledge the second presentment raised by an acquirer for a chargeback.![acknowledge chargeback sample integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/acknowledge_chargeback_integ_def.png)
6. Activate the integration definitions.