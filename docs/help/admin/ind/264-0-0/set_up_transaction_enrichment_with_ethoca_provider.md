---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 023a6db1a790a096401c397e979ed6204d56e3ecc860b4a8c7804ec5ff1842ab
title: Set Up Mastercard Transaction Enrichment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_transaction_enrichment_with_ethoca_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_transaction_enrichment_with_ethoca_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f3d4738c44d7202b8b016042cea3ac0a9298e5c748f4dbe21bb363e381cb407
description: Show rich merchant details for Mastercard transactions by integrating Transaction Dispute Management with Ethoca Consumer Clarity™. This integration provides cardholders with clear, recognizable information from the merchant to add valuable context to their transaction history.
products:
  - Financial Services
release: "264"
---
# Set Up Mastercard Transaction Enrichment

Show rich merchant details for Mastercard transactions by integrating Transaction Dispute Management with Ethoca Consumer Clarity™. This integration provides cardholders with clear, recognizable information from the merchant to add valuable context to their transaction history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Configure the Endpoint for Ethoca Consumer Clarity™

Create external credentials and named credentials with details of how Salesforce authenticates to these enrichment providers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d287192e96">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e96 ">To view external credentials:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e96 ">View Setup and Configuration</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e96 ">To create, edit, or delete external credentials:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e96 ">Manage Named Credentials or Customize Applications</td>

              </tr>
            </tbody>
          </table>

Before you begin, ensure that you enabled user access to the User External Credentials object. See [Enable User Access to User External Credentials Object for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_user_access_to_user_external_credentials_object.htm&release=264.0.0&type=5 "To authenticate users with external systems, such as Mastercom®, enable access to the User External Credentials object. Users need this access to store the encrypted tokens required to perform callouts, such as retrieving transaction data or submitting chargebacks.").

1. To specify the URL of the Ethoca Consumer Clarity enrichment provider endpoint, create a custom authentication external credential.
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
    2. To create an external credential, go to External Credentials and then click **New**.
    3. Enter a label and a name for the external credential.
    4. From the Authentication Protocol dropdown list, select **Custom**.
    5. Save your changes.
    6. To create a named credential to reference the external credential you created, go to Named Credentials and then click **New**.
    7. Enter a label and a name for the named credential.
        
        Make a note of the named credential name. Use it to update the integration definition.
    8. In the URL field, enter the URL of the callout endpoint.
    9. From the External Credential dropdown list, select the external credential that you created.
    10. Save your changes.
        
        You’re taken to the Named Credentials screen.
2. Create a principal for the custom authentication external credential.
    
    After you’ve created an external credential that uses custom authentication, create a principal for it. You can then map this principal to profiles of users who need access.
    
    1. On the Named Credentials page, go to **External Credentials**.
    2. Select the custom external credential you created.
    3. Scroll to the Principals section.
    4. To create a principal for this external credential, click **New**.
    5. Enter a parameter name and a sequence number.
    6. From the Identity Type dropdown list, select **Named Principal**.
    7. Enter a username and a password.
    8. Save your changes.
3. Enable the external credential principal for users.
    
    To make callouts to the external Ethoca enrichment provider, give profiles access to the principal of the external credential that you created. For more information, see [Enable External Credential Principals](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5&language=en_US).
4. Store the private keys of Ethoca Consumer Clarity as a certificate in Salesforce.
    
    The consumer key and the private keys establish a secure connection between Salesforce and the external enrichment provider.
    
    1. Convert the P12 keystore containing the private keys of Consumer Clarity into a Salesforce-compatible JavaKeystore (JKS) format using this command.
        
        `keytool -importkeystore -srckeystore [MY_FILE.p12] -srcstoretype pkcs12 -srcalias [ALIAS_SRC] -destkeystore [MY_KEYSTORE.jks] -deststoretype jks -deststorepass [PASSWORD_JKS] -destalias [ALIAS_DEST]`
        
        For more information, see [Generate a salesforce compatible JKS from PFX or P12](https://help.salesforce.com/s/articleView?id=000381987&language=en_US).
    2. From Setup, in the Quick Find box, enter Certificate, and then select **Certificate and Key Management**.
    3. Click **Import from Keystore**.
    4. Upload the keystore file that you converted.
    5. Enter the keystore password.
    6. Save your changes.

#### See Also

- [Create and Edit a Custom Authentication External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_custom_auth_ext_cred.htm&type=5&language=en_US)
- [Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_about.htm&type=5&language=en_US)

## Create an Integration Definition for Ethoca Consumer Clarity™

Transaction Dispute Management uses an integration definition to specify the details of how Salesforce communicates with the Ethoca Consumer Clarity™ transaction enrichment provider. The integration definition calls the API to get the merchant-related information for transactions in the dispute intake OmniScript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d287192e431">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e431 ">To create Apex-defined integration definitions:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e431 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

Before you begin, ensure that you created the needed named credentials and external credentials. See [Set Up Mastercard Transaction Enrichment](https://help.salesforce.com/s/articleView?id=ind.set_up_transaction_enrichment_with_ethoca_provider.htm&release=264.0.0&type=5 "Show rich merchant details for Mastercard transactions by integrating Transaction Dispute Management with Ethoca Consumer Clarity™. This integration provides cardholders with clear, recognizable information from the merchant to add valuable context to their transaction history.").

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. For Type, select **Apex Defined**.
4. Enter a name and a developer name for the integration definition.
5. Enter a name and a developer name for the integration definition.
    
    Make a note of the developer name of the integration definition. Use it to update the FSCTransactionDisputeManagement/ThirdPartyEthocaEnrichment Integration Procedure.
6. Click **Next**.
7. Search for and select **ThirdPartyConsumerClarityEnrchIntegPrvd** Apex class.
8. For the Enrichment Provider Named Credential attribute value, enter the name of the named credential that you created for Consumer Clarity.
9. For the Get Ethoca Consumer Key attribute value, enter the consumer key that you obtained from Consumer Clarity for enrichment.
10. For the Get Ethoca Secret Certificate Name attribute value, enter the name of the certificate containing the private keys of Consumer Clarity that you uploaded to Salesforce.
11. Save and activate the integration definition.

## Update the Integration Procedure with the Integration Definition Name

Add the developer name of the integration definition you created for the enrichment service provider in the FSCTransactionDisputeManagement/ThirdPartyEthocaEnrichment integration procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d287192e589">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e589 ">To update Integration Procedures:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e589 ">OmniStudio Admin</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e589 ">To run Integration Procedures:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d287192e589 ">OmniStudio User</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **Integration Procedures**.
3. Select the FSCTransactionDisputeManagement/ThirdPartyPlaidEnrichment Integration Procedure and open the highest version.
4. Create a version of the Integration Procedure.
5. Click **CallEthocaEnrichmentApi** remote action.
6. In the Additional Input section, for **IntegrationDefinition**, enter the developer name of the integration definition you created for the Consumer Clarity enrichment provider.
7. Save and activate the Integration Procedure.