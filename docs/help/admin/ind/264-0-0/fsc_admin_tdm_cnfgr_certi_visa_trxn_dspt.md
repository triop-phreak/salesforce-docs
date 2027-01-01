---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b24b1f6d51813fc34f1cb984dfb9f85e3a8c11b8ba1e5ab1c9a16ed96f6f9fa
title: Configure Certificates for Visa Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_cnfgr_certi_visa_trxn_dspt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_cnfgr_certi_visa_trxn_dspt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4338fe6510255652f63b42e5ac4f79ef083e768fef1057a7fc2cbdb9201e212f
description: Establish a trusted relationship with the Visa network to authorize your API requests for transaction disputes. This mutual authentication configuration safeguards your integration and makes sure that only verified and trusted systems exchange sensitive dispute data.
products:
  - Financial Services
release: "264"
---
# Configure Certificates for Visa Transaction Disputes

Establish a trusted relationship with the Visa network to authorize your API requests for transaction disputes. This mutual authentication configuration safeguards your integration and makes sure that only verified and trusted systems exchange sensitive dispute data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d126278e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126278e71 ">To create, edit, and manage certificates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126278e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Generate a Certificate Signing Request (CSR) and a private key by using the instructions provided in your Visa onboarding documentation.
    
    Save the password that you create during this process. You need this password later to access your keystore.
2. Send your generated CSR to Visa for validation.
    
    After approval, Visa returns a signed certificate file, in .pem format. The file contains your signed certificate, the Visa intermediate certificate, and the Visa root certificate.
3. Open the signed certificate file in a text editor.
    
    The file contains three distinct certificate blocks. For each certificate, copy the entire block of text, including the -----BEGIN CERTIFICATE----- and -----END CERTIFICATE----- lines.
    
    1. Scroll to the bottom of the file. Copy the last certificate block and save it as root.pem.
    2. Find the certificate block in the middle of the file. Copy the middle certificate block and save it as intermediate.pem.
    3. Find the certificate block at the top of the file. Copy the first certificate block and save it as my\_cert.pem.
4. Import the certificates into your private keystore by using the keytool command. Import them in this order.
    1. To import the root certificate, use this command.
        
        `keytool -import -trustcacerts -file root.pem -alias visa_root_ca -keystore privatekey.jks`
    2. To import the intermediate certificate, use this command.
        
        `keytool -import -trustcacerts -file intermediate.pem -alias visa_intermediate_ca -keystore privatekey.jks`
    3. To import the signed certificate, use this command.
        
        `keytool -import -trustcacerts -file my_cert.pem -alias server -keystore privatekey.jks`
5. Upload the keystore to Salesforce.
    1. From Setup, in the Quick Find box, enter Certificate and Key Management, and then select **Certificate and Key Management**.
    2. Click **Import from Keystore**.
    3. Upload your final Java Keystore (JKS) file. For example, privatekey.jks.
    4. Enter the keystore password that you created and saved.
    5. Save your changes.