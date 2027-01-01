---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5a8f0d03debad3fb88294acd271f6e8ad5fe47f156f2bf4d222ca6fb374cd44
title: Wrap BYOK Key Material
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_generate_secret.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_secret.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ac4668ccd275837523b1bbe8d65b50e84c1476a3b238de8c2e57e6002cf58b2
description: Generate a random number as your BYOK key material. For FLE only, you also calculate an SHA256 hash of the secret and encrypt it with the public key from the BYOK-compatible certificate you generated.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Wrap BYOK Key Material

Generate a random number as your BYOK key material. For FLE only, you also calculate an SHA256 hash of the secret and encrypt it with the public key from the BYOK-compatible certificate you generated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159220e79">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159220e79 ">Edit, upload, and download HSM-protected certificates with the
              Shield Platform Encryption Bring Your Own Key service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159220e79 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note You can use a secret as a BYOK key only one time. If you need multiple BYOK keys, you need to use a unique secret for each one.

1. Generate a 256-bit secret using the method of your choice.
    
    You can generate your secret in one of 2 ways:
    
    - Use a key brokering partner that can generate, secure, and share access to your tenant secret.
    - Use your own on-premises resources to generate a secret programmatically, using an open-source library such as Bouncy Castle or OpenSSL.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)
        
        Tip We've provided scripts that may help you create wrapped BYOK secrets for all BYOK types. Refer to the sample scripts in this section for details.
2. Wrap your tenant secret with the public key from the 4096-bit BYOK-compatible certificate you generated, using the SHA512 padding algorithm required for the feature.
    
    For field-level encryption, specify the OAEP padding scheme. Make sure the resulting encrypted tenant secret and hashed tenant secret files are encoded using base64. For Search Index and Database Encryption, specify the PKCS#11 `CKM_RSA_AES_KEY_WRAP` scheme.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Though we recommend the SHA512 padding algorithm, tenant secrets using the OAEP padding scheme can still use the SHA1 padding algorithm.
3. Encode this encrypted secret to base64.
4. Calculate an SHA-256 hash of the plaintext secret.
5. Encode the SHA-256 hash of the plaintext secret to base64.

- **[Sample Script for Generating a BYOK Tenant Secret](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_script.htm&release=264.0.0&type=5)**  
    We provide a helper script that may be handy for preparing your tenant secret for upload. The script generates a random number as your tenant secret, calculates an SHA256 hash of the secret, and uses the public key from the certificate to encrypt the secret. This script is for creating a BYOK tenant secret only FLE, Files and Attachments, and Event Data.
- **[Sample Script for Generating BYOK Secrets for Search and for Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_script_seas_tle.htm&release=264.0.0&type=5)**  
    We’ve provided a script to help you upload your BYOK material for Search and for Database Encryption. It creates an uploadable DEK for Search, or an uploadable tennant secret for Database Encryption. The script generates a random number as your secret and uses the public key from the certificate to encrypt the secret.
- **[Sample Script for Generating BYOK Secrets for Archive, Backup & Recover Next, and Data 360](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_script_dc_root.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption provides a script to help you upload customer-supplied key material for Archive, Backup & Recover Next, and Data 360 data. It creates a root key that you can then upload to Salesforce. The script generates a random number as your secret and uses the public key from the certificate to encrypt the secret.