---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e81d18daebfb0ef9f12d00eb39427e617ec34c2cb6d095de0d052c2ffc97e836
title: Generate a BYOK-Compatible Certificate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_generate_cert.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_cert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c32d6a485d8f8822363abb026bd4c85d4aa85a1b76e2e12284808e914b6abbc
description: To encrypt data in Salesforce with Bring Your Own Key (BYOK) key material for any feature, such as field-level encryption or Search Encryption, use Salesforce to generate a 4096-bit RSA certificate. You can generate a self-signed or certificate-authority (CA) signed certificate. Each BYOK-compatible certificate’s private key is encrypted with a derived, org-specific tenant secret key.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Generate a BYOK-Compatible Certificate

To encrypt data in Salesforce with Bring Your Own Key (BYOK) key material for any feature, such as field-level encryption or Search Encryption, use Salesforce to generate a 4096-bit RSA certificate. You can generate a self-signed or certificate-authority (CA) signed certificate. Each BYOK-compatible certificate’s private key is encrypted with a derived, org-specific tenant secret key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19432e79">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19432e79 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19432e79 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19432e79 ">Edit, upload, and download HSM-protected certificates with the
              Shield Platform Encryption Bring Your Own Key service</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19432e79 ">
              <p>Manage Certificates </p>
              <p>AND</p>
              <p>Customize
                Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Encryption Keys</p>
            </td>

          </tr>
        </tbody>
      </table>

This task shows how to create a self-signed certificate using Setup. If you’re not sure whether a self-signed or CA-signed certificate is right for you, consult your organization’s security policy. For more information about what each option implies, see [Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_about.htm&language=en_US).

To create a CA-signed certificate, follow the instructions in [Generate a Certificate Signed By a Certificate Authority](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_uploading_signed_cert.htm&language=en_US). To make sure that your certificate is BYOK-compatible, remember to set the Exportable Private Key, Key Size, and Platform Encryption settings as per the requirements for a self-signed certificate.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Salesforce is complying with an industry-wide reduction of the time to expiration for CA certificates. Please read the information in [Certificates in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_policy_and_rotation.htm&language=en_US) and plan accordingly.

To create a self-signed certificate:

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. Click the tab for the feature for which you want to create a BYOK certificate. For example, **Fields and Files (Probabalistic)** or **Search Index**, or **Database Encryption**
3. Click **Bring Your Own Key**.
    
    Salesforce shows the Bring Your Own Key page.
4. Click **Create Self-Signed Certificate**.
    
    Salesforce shows the **Certificate and Key Edit** page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Database Encryption and Search Index Encryption only accept a self-signed certificate, so the self-signed certificate form shows automatically.
5. Enter a unique name for your certificate in the Label field. The Unique Name field automatically assigns a name based on what you enter in the Label field.
    
    The Exportable Private Key (1), Key Size (2), and Use Platform Encryption (3) settings are preset. (For a BYOK certificate, you must select 4096 for the key size). These settings ensure that your self-signed certificate is compatible with Salesforce Shield Platform Encryption.
    
    ![BYOK-compatible self-signed certificate settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_byok_generate_search_index_cert.png)
6. When the Certificate and Key Detail page appears, click **Download Certificate** (for Files and Fields) or **Download Certificate and Token** (for Search Index and Database Encryption).
    
    The certificate and optional session token are saved to your computer.
7. Back up the certificate file and session token to a secure location.