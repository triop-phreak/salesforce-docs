---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca94edb5cec0c0a82a5f3d2ac98fa23fa6e2a1e5f8c50b75b748d5eb24143469
title: Enable Merchant Alerts for Mastercard Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_merchant_alerts_for_disputed_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_merchant_alerts_for_disputed_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1ebacaa9099eb335e83ba7ab440f01ec19a8678c8a2a209bc8b7c28fe8e28f8
description: Transaction Dispute Management integrates with Ethoca Merchant Alerts™ to notify merchants about disputed transactions through alerts. With this integration, you can communicate with the merchants involved in disputed transactions and reduce the likelihood of chargebacks. The alert statuses and outcomes are stored in Salesforce. Your dispute processing team can use the alert status and outcome to monitor the dispute resolution workflow and facilitate faster dispute resolutions.
products:
  - Financial Services
release: "264"
---
# Enable Merchant Alerts for Mastercard Transaction Disputes

Transaction Dispute Management integrates with Ethoca Merchant Alerts™ to notify merchants about disputed transactions through alerts. With this integration, you can communicate with the merchants involved in disputed transactions and reduce the likelihood of chargebacks. The alert statuses and outcomes are stored in Salesforce. Your dispute processing team can use the alert status and outcome to monitor the dispute resolution workflow and facilitate faster dispute resolutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Configure the Endpoint of Merchant Alerts Provider

Transaction Dispute Management integrates with Ethoca Merchant Alerts™ to raise merchant alerts for disputed transactions. Create an external credential with the details of how Salesforce authenticates to the merchant alert provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d282596e96">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e96 ">To view external credentials:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e96 ">View Setup and Configuration</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e96 ">To create, edit, or delete external credentials:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e96 ">Manage Named Credentials or Customize Applications</td>

              </tr>
            </tbody>
          </table>

Before you begin, ensure that you enabled user access to the User External Credentials object. See [Enable User Access to User External Credentials Object for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_user_access_to_user_external_credentials_object.htm&release=264.0.0&type=5 "To authenticate users with external systems, such as Mastercom®, enable access to the User External Credentials object. Users need this access to store the encrypted tokens required to perform callouts, such as retrieving transaction data or submitting chargebacks.").

1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
2. To create an external credential, go to External Credentials, and then click **New**.
3. Enter a label and a name for the external credential.
4. From the Authentication Protocol dropdown list, select **Basic Authentication**.
5. Save your changes.
6. From the external credentials list view, select the external credential you created.
7. To create a principal for this external credential, click **New**.
8. Enter a parameter name and a sequence number.
9. From the Identity Type dropdown list, select **Named Principal**.
10. Enter a username and a password.
11. Save your changes.
12. Enable the external credential principal for users.
    
    To make callouts to the external merchant alert provider, give profiles access to the principal of the external credential that you created. For more information, see [Enable External Credential Principals](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5&language=en_US).
13. To create a named credential to reference the external credential you created, go to Named Credentials and then click **New**.
14. Enter a label and a name for the named credential.
    
    Make a note of the named credential name. Use it to update the integration definition.
15. In the **URL** field, enter the URL of the callout endpoint.
16. From the External Credential dropdown list, select the external credential that you created.
17. Save your changes.

#### See Also

- [Create and Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5&language=en_US)
- [Create and Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5&language=en_US)

## Create Integration Definitions for Merchant Alerts Provider

Transaction Dispute Management uses integration definitions to specify the details of how Salesforce communicates with Ethoca Merchant Alerts™ to raise alerts for disputed transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d282596e324">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e324 ">To create Apex-defined integration definitions:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e324 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

Before you begin, ensure that you created the needed external credentials. See [Enable Merchant Alerts for Mastercard Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_merchant_alerts_for_disputed_transactions.htm&release=264.0.0&type=5 "Transaction Dispute Management integrates with Ethoca Merchant Alerts™ to notify merchants about disputed transactions through alerts. With this integration, you can communicate with the merchants involved in disputed transactions and reduce the likelihood of chargebacks. The alert statuses and outcomes are stored in Salesforce. Your dispute processing team can use the alert status and outcome to monitor the dispute resolution workflow and facilitate faster dispute resolutions.").

1. From Setup, in the Quick Find box, enter Integrations Definitions, and then select **Integration Definitions**.
2. Click + New.
3. For Type, select Apex Defined.
4. Enter a name and a developer name for the integration definition.
    
    Make a note of the developer name of the integration definition. Use it to update the Process Disputed Transactions flow orchestrator.
5. Click **Next**.
6. Search for and select the disputemanagement.FSCSubmitTrxnAlertIntegrationProvider Apex class.
    
    The integration definition uses this Apex class to submit valid disputed transactions to the merchant alert provider.
7. For Attribute Value, enter the name of the named credential that you created earlier for the merchant alerts provider.
8. Save and activate the integration definition.
9. To check the alert status and outcome of the submitted disputed transactions, create another integration definition with these details.
    
      
    | APEX CLASS | ATTRIBUTE NAME | ATTRIBUTE VALUE |
    | --- | --- | --- |
    | disputemanagement.FSCRefreshAlertStatusIntegrationProvider | Named Credential | For Attribute Value, enter the name of the named credential that you created earlier for the merchant alerts provider. |
    
    Make a note of the developer name of the integration definition. Use it to update the FSCTransactionDisputeManagement/GetAlertStatus integration procedure.
10. Save and activate the integration definition.
11. To retry the action of submitting the disputed transactions to the merchant alert provider, create another integration definition with these details.
    
      
    | APEX CLASS | ATTRIBUTE NAME | ATTRIBUTE VALUE |
    | --- | --- | --- |
    | disputemanagement.FSCRetrySubmitTrxnAlertIntegrationProvider | Named Credential | For Attribute Value, enter the name of the named credential that you created earlier for the merchant alerts provider. |
    
    Make a note of the developer name of the integration definition. Use it to update the FSCTransactionDisputeManagement/GetAlertStatus integration procedure.
12. Save and activate the integration definition.

## Update the Integration Procedure with Integration Definition Names

Add the developer names of the integration definitions used for checking the alert status and outcome of disputed transactions, and for retrying the action of submitting the disputed transactions in the FSCTransactionDisputeManagement/GetAlertStatus Integration Procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d282596e579">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e579 ">To update Integration Procedures:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e579 ">OmniStudio Admin</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e579 ">To run Integration Procedures:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e579 ">OmniStudio User</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **Integration Procedures**.
3. Select the **FSCTransactionDisputeManagement/GetAlertStatus** Integration Procedure and open the highest version.
4. Create a version of the Integration Procedure.
5. Click **CheckStatusIntegrationProvider** remote action.
6. In the Additional Input section, for **IntegrationDefinition**, enter the developer name of the integration definition you created earlier for checking the alert status and outcome of disputed transactions.
7. Click **RetryFetchStatus** remote action.
8. In the Additional Input section, for **IntegrationDefinition**, enter the developer name of the integration definition you created earlier for retrying the action of submitting the disputed transactions.
9. Save and activate the Integration Procedure.

## Update the Process Disputed Transactions Flow Orchestrator

When a service catalog request record is created for a transaction dispute service process request, the Process Disputed Transactions flow orchestrator calls an action to submit all the valid transactions in the dispute request to a merchant alert provider to raise merchant alerts. Update the flow orchestrator with the service catalog definition ID and Integration definition name to establish a secured connection with the merchant alert provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d282596e723">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e723 ">To open, edit, or create an orchestration in Flow Builder:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e723 ">Manage Flow</td>

              </tr>
            </tbody>
          </table>

1. In Setup, in the Quick Find box, enter Flow, and then click **Flows**.
2. Click **New Flow**.
3. Click **All + Templates** and select **Flow Orchestration**.
4. Select **Process Disputed Transactions** and click **Create**.
5. Save the flow orchestrator.
6. Enter an orchestration label and an API name.
7. Save your changes.
8. On the **Process Disputed Transactions** flow orchestrator screen, click the **Record-Triggered Orchestration Start** element.
9. Under **Set Entry Conditions**, update the value of the **SVcCatalogItemDefinitionId** field with the ID of the active transaction dispute service process definition.
    
    To find the SVcCatalogItemDefinitionIdID, in Service Process Studio, open the service process definition that you created for the transaction dispute service process. In the address bar of your browser, the value shown for the serviceProcessDefinitionId parameter is the value for SVcCatalogItemDefinitionIdID.
10. On the **Process Disputed Transactions** flow orchestrator screen, select the **Submit Disputed Transactions** background step.
11. Under **Set Input Values for the Selected Action**, update the value of the **IntegrtationDefinitionName** variable with the name of the integration definition that you created for submitting valid disputed transactions to the merchant alerts provider.
12. Save and activate the flow orchestrator.

## View Merchant Alert Status and Outcome

When a service catalog request record is created for a transaction dispute service process request, the Process Disputed Transactions flow orchestrator calls an action to submit all the valid transactions in the dispute request to Ethoca Merchant Alerts™ to raise alerts. To show your dispute case owners the alert status and outcome of the submitted disputed transactions, add the FSCTransactionDisputeManagementShowAlertStatus FlexCard to the case record page. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d282596e905">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e905 ">To create and save Lightning pages in the Lightning App Builder:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e905 ">Customize Application</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e905 ">To view Lightning pages in the Lightning App Builder</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d282596e905 ">View Setup and Configuration</td>

              </tr>
            </tbody>
          </table>

1. In Setup, go to **Object Manager**.
2. In the Quick Find box, enter Case, and then select **Case**.
3. Click **Lightning Record Pages**, and then select **Case Record Page**.
4. Click **Edit**.
5. In the Lightning App Builder, from the list of Standard components, locate and drag the **Flexcard** component onto the canvas.
6. On the FlexCard properties pane, in the **Flexcard Name** field, search for and select **FSCTransactionDisputeManagementShowAlertStatus**.
7. Save your changes, and then activate the page, if necessary.
    
    The FSCTransactionDisputeManagementShowAlertStatus FlexCard shows the transactions for which alerts were raised and their corresponding merchant name, alert delivery status, and alert outcome.