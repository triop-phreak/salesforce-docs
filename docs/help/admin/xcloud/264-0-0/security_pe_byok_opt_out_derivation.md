---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28580f8a84df237e5502c35e4acb373a7250c21ecf430bfd3b09ac33720eaeda
title: Opt Out of Key Derivation with BYOK
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_opt_out_derivation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_opt_out_derivation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d94b070c3a5fef176d2b2c8db4a7c03a7b5d75b52f46683683a1b55242b4a39
description: For Field-Level Encryption (FLE), Files and Attachments, and Event Bus Data, you can opt out of key derivation and upload a final data encryption key (DEK). Opting out gives you even more control of the key material used to encrypt and decrypt your data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Opt Out of Key Derivation with BYOK

For Field-Level Encryption (FLE), Files and Attachments, and Event Bus Data, you can opt out of key derivation and upload a final data encryption key (DEK). Opting out gives you even more control of the key material used to encrypt and decrypt your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121335e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121335e73 ">To generate, destroy, export, import, and upload tenant secrets and customer-supplied
              key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121335e73 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121335e73 ">To allow BYOK to opt out of key derivation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121335e73 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Encryption Keys</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This page is about Shield Platform Encryption, not Classic Encryption. [What's the difference?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&release=264.0.0&type=5 "Shield Platform Encryption offers two paths toward encrypting data: Field-Level Encryption and Database Encryption. Both offer control over key material and encrypt a broader range of data than Classic Encryption. Each Shield Platform Encryption option offers different data coverage, key management options, and support for functionality such as filtering and sorting. Use the comparison table in this article to help you decide which option best meets your encryption requirements.")

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important With Database Encryption, you must use KDF. Opting out of KDF is not supported for Database Encryption.

Generate your customer-supplied data encryption key using a method of your choice. Then calculate an SHA256 hash of the key, and encrypt it with the public key from a BYOK-compatible certificate. See [Upload Your BYOK Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_upload_keys.htm&release=264.0.0&type=5 "After you prepare your Bring Your Own Key (BYOK) key material, upload it to Salesforce. You can upload keys for most categories of data that Shield Platform Encryption supports. Each data category uses a different type of key material: tenant secrets for deriving data encryption keys, data encryption keys (DEKs) for direct encryption, or root keys for securing other keys. You upload the key for your category of data, such as search indexes, plus a second file that secures your key material during upload.") for details about how to prepare customer-supplied key material.

1. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
2. In the Advanced Encryption Settings section, turn on **Allow BYOK to Opt-Out of Key Derivation.**
    
    You can also enable the Allow BYOK to Opt-Out of Key Derivation setting programmatically. See [EncryptionKeySettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_encryptionkeysettings.htm) in the Metadata API Developer Guide.
    
    You can now opt out of key derivation when you upload key material.
3. From Setup, in the Quick Find box, enter Key Management, and then select **Key Management**.
4. In the Key Management Table, select a key type.
5. Click **Bring Your Own Key**.
6. Deselect **Use Salesforce key derivation**.
    
    ![Uncheck Use Salesforce key derivation option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/key_derivation_opt_out.jpg)
7. In the Upload Tenant Secret section, attach your encrypted DEK and your plaintext hashed file.
    
    The key material you upload will be used as a DEK, not as a tenant secret.
8. Click **Upload**.
    
    This data encryption key automatically becomes the active key. From now on, the Shield Key Management Service (KMS) skips the derivation process and uses your data encryption key to directly encrypt and decrypt your data. You can review the derivation status of all key material on the Key Management page.
    
    ![An uploaded tenant secret becomes the active secret.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_byok_active.png)
9. Export your data encryption key and back it up as prescribed in your organization’s security policy.
    
    To restore your data encryption key, reimport it. The exported data encryption key is different from the data encryption key that you uploaded. It’s encrypted with a different key and has additional embedded metadata. See [Back Up Your Tenant Secret](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_import_export_keys.htm&release=264.0.0&type=5 "Your Shield Platform Encryption tenant secret is unique to your org and to the specific data to which it applies. Salesforce recommends that you export your tenant secret to ensure continued access to the related data.") in _Salesforce Help_.