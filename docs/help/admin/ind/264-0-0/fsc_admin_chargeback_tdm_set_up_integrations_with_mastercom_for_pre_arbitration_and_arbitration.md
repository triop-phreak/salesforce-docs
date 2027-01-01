---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b8a524a3e32645563a7643f4ce13cc1268c1ed6f8b614c243289333b8e6a26d
title: Set Up Integrations with Mastercom® for Pre-Arbitration and Arbitration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_set_up_integrations_with_mastercom_for_pre_arbitration_and_arbitration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_with_mastercom_for_pre_arbitration_and_arbitration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 967748f0f993f7e806239645bccc73667742eba9759294773602498b8b42e33a
description: Transaction Dispute Management uses integration definitions to specify the details of how Salesforce integrates with Mastercom to initiate pre-arbitration and arbitration processes in response to a second presentment. Create integration definitions to call the Mastercom APIs.
products:
  - Financial Services
release: "264"
---
# Set Up Integrations with Mastercom® for Pre-Arbitration and Arbitration

Transaction Dispute Management uses integration definitions to specify the details of how Salesforce integrates with Mastercom to initiate pre-arbitration and arbitration processes in response to a second presentment. Create integration definitions to call the Mastercom APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d301693e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d301693e69 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d301693e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard OR Financial Services Cloud Extension OR FSC
                Service</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- [Configure the endpoint for Mastercom.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_endpoint.htm&release=264.0.0&type=5 "Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.")
- [Set up integrations with Mastercom for chargebacks.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_with_mastercom.htm&release=264.0.0&type=5 "Use integration definitions to specify the details of how Salesforce integrates with Mastercom to initiate chargebacks for transaction disputes. Create integration definitions to call the Mastercom APIs.")
- [Set up integrations with Mastercom for second presentment.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_mastercom_second_presentment.htm&release=264.0.0&type=5 "Transaction Dispute Management uses integration definitions to specify the details of how Salesforce integrates with Mastercom to address the second presentment received in response to a chargeback. Create integration definitions to call the Mastercom APIs.")

Integration with Mastercom APIs help issuers to create pre-arbitration and arbitration for disputed transactions in these scenarios.

- When the issuer changes the reason code for the disputed transaction.
- When the issuer chooses to create a pre-arbitration.
- When pre-arbitration is mandatory based on predefined business rules.

1. To integrate with Mastercom to file a pre-arbitration case for a disputed transaction, create an integration definition.
    1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
    2. Click **\+ New**.
    3. Select **Apex Defined** as the type.
    4. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you create a stage management plan for initiating pre-arbitration.
    5. Search for and select **disputemanagement.ThirdPartyMastercomCreateArbitrationCases\_V1** as the apex class.
    6. For the Mastercom Named Credential attribute value, enter the name of the named credential that you created for Mastercom.
    7. For the Mastercom Consumer Key attribute value, enter the Mastercom consumer key that you obtained from Mastercom.
        
        You can retrieve the consumer key from the Mastercom Developer Portal.
    8. For the Mastercom Secret Certificate Name attribute value, enter the name of the certificate containing the private keys of Mastercom that you uploaded to Salesforce. See [Configure the Endpoint for Mastercom®.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_endpoint.htm&release=264.0.0&type=5 "Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.")
    9. Search for and select **FSCTransactionDisputeManagement\_ThirdPartyMastercomCreateCase** as the input integration procedure name.
    10. For the Get Case Type attribute value, enter Pre-Arbitration.
        
        Here’s a sample integration definition to integrate with Mastercom to file a pre-arbitration case for a disputed transaction.![Apex Class Values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/apex_class_1.png)
    11. Save your changes and activate the integration definition.
2. To integrate with Mastercom to file an arbitration case for a disputed transaction, create another integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you create a stage management plan for initiating arbitration.
    3. Search for and select **disputemanagement.ThirdPartyMastercomCreateArbitrationCases\_V1** as the apex class.
    4. For the Mastercom Named Credential attribute value, enter the name of the named credential that you created for Mastercom.
    5. For the Mastercom Consumer Key attribute value, enter the Mastercom consumer key that you obtained from Mastercom.
        
        You can retrieve the consumer key from the Mastercom Developer Portal.
    6. For the Mastercom Secret Certificate Name attribute value, enter the name of the certificate containing the private keys of Mastercom that you uploaded to Salesforce. See [Configure the Endpoint for Mastercom®.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_endpoint.htm&release=264.0.0&type=5 "Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.")
    7. Search for and select **FSCTransactionDisputeManagement\_ThirdPartyMastercomCreateCase** as the input integration procedure name.
    8. For the Get Case Type attribute value, enter Arbitration.
        
        Here’s a sample integration definition to integrate with Mastercom to file a pre-arbitration case for a disputed transaction.![Apex Class Values for Arbitration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/apex_class_2.png)
    9. Save your changes and activate the integration definition.
3. To integrate with Mastercom to retrieve the details for an existing claim, including any pre-arbitration or arbitration cases with which the claim is associated, create another integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
    3. Search for and select **disputemanagement.ThirdPartyMastercomGetClaimOutcome\_V1** as the apex class.
    4. For the Mastercom Named Credential attribute value, enter the name of the named credential that you created for Mastercom.
    5. For the Mastercom Consumer Key attribute value, enter the Mastercom consumer key that you obtained from Mastercom.
        
        You can retrieve the consumer key from the Mastercom Developer Portal.
    6. For the Mastercom Secret Certificate Name attribute value, enter the name of the certificate containing the private keys of Mastercom that you uploaded to Salesforce. See [Configure the Endpoint for Mastercom®.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_endpoint.htm&release=264.0.0&type=5 "Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.")
    7. Search for and select **FSCTxnDisputeMgmt\_ThirdPartyMastercomGetClaimOutputProcessor** as the output integration procedure name.
        
        Here’s a sample integration definition to integrate with Mastercom to retrieve the details for an existing claim, including any pre-arbitration or arbitration cases with which the claim is associated.![Apex Class 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/apex_class_3.png)
    8. Save your changes and activate the integration definition.
4. To integrate with Mastercom to retrieve all the documents associated with a pre-arbitration or arbitration case, in a desired format, create another integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
    3. Search for and select **disputemanagement.ThirdPartyMastercomGetPreArbitrationCaseDoc\_V1** as the apex class.
    4. For the Mastercom Named Credential attribute value, enter the name of the named credential that you created for Mastercom.
    5. For the Mastercom Consumer Key attribute value, enter the Mastercom consumer key that you obtained from Mastercom.
        
        You can retrieve the consumer key from the Mastercom Developer Portal.
    6. For the Mastercom Secret Certificate Name attribute value, enter the name of the certificate containing the private keys of Mastercom that you uploaded to Salesforce. See [Configure the Endpoint for Mastercom®.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_endpoint.htm&release=264.0.0&type=5 "Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.")
    7. Enter ORIGINALas the attribute value for the Get File Format Name attribute.
        
        Here’s a sample integration definition to integrate with Mastercom to retrieve all the documents associated with a pre-arbitration or arbitration case, in a desired format.![Apex Class 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/apex_class_4.png)
    8. Save your changes and activate the integration definition.
5. To integrate with Mastercom to retrieve the status of documents associated with a specific list of cases, create another integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
    3. Search for and select **disputemanagement.ThirdPartyMastercomGetPreArbtDocUploadStatus\_V1** as the apex class.
    4. For the Mastercom Named Credential attribute value, enter the name of the named credential that you created for Mastercom.
    5. For the Mastercom Consumer Key attribute value, enter the Mastercom consumer key that you obtained from Mastercom.
        
        You can retrieve the consumer key from the Mastercom Developer Portal.
    6. For the Mastercom Secret Certificate Name attribute value, enter the name of the certificate containing the private keys of Mastercom that you uploaded to Salesforce. See [Configure the Endpoint for Mastercom®.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_endpoint.htm&release=264.0.0&type=5 "Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.")
    7. For the Get Case Type attribute value, enter Pre-Arbitration.
        
        Here’s a sample integration definition to integrate with Mastercom to search for the status of documents associated with a specific list of cases.![Apex Class 5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/apex_class_5.png)
    8. Save your changes and activate the integration definition.
6. To integrate with Mastercom to act on a case filing, for example, to escalate a pre-arbitration case to arbitration, create another integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter a name and developer name for the integration definition.
        
        Note the developer name and use it when you create a stage management plan for initiating pre-arbitration or arbitration.
    3. Search for and select **disputemanagement.ThirdPartyMastercomEscalatePreArbitrationCase\_V1** as the apex class.
    4. For the Mastercom Named Credential attribute value, enter the name of the named credential that you created for Mastercom.
    5. For the Mastercom Consumer Key attribute value, enter the Mastercom consumer key that you obtained from Mastercom.
        
        You can retrieve the consumer key from the Mastercom Developer Portal.
    6. For the Mastercom Secret Certificate Name attribute value, enter the name of the certificate containing the private keys of Mastercom that you uploaded to Salesforce. See [Configure the Endpoint for Mastercom®.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_endpoint.htm&release=264.0.0&type=5 "Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.")
    7. Search for and select**FSCTransactionDisputeManagement\_ThirdPartyMastercomEscalateCase**as the input integration procedure name.
        
        Here’s a sample integration definition to integrate with Mastercom to act on a case filing, for example, to escalate a pre-arbitration case to arbitration.![Apex Class 6](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/apex_class_6.png)
    8. Save your changes and activate the integration definition.