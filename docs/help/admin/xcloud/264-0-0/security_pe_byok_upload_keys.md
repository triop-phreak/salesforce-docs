---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecbd299bfa2e29dda98ab73ccddd12a98d9d895cfad733c0b8b7cf19cb3c6197
title: Upload Your BYOK Key Material
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_upload_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_upload_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e707ca2158302e1e1605ca3897cdf192edf9680b0753f2f67cd18740e6c381ee
description: "After you prepare your Bring Your Own Key (BYOK) key material, upload it to Salesforce. You can upload keys for most categories of data that Shield Platform Encryption supports. Each data category uses a different type of key material: tenant secrets for deriving data encryption keys, data encryption keys (DEKs) for direct encryption, or root keys for securing other keys. You upload the key for your category of data, such as search indexes, plus a second file that secures your key material during upload."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Upload Your BYOK Key Material

After you prepare your Bring Your Own Key (BYOK) key material, upload it to Salesforce. You can upload keys for most categories of data that Shield Platform Encryption supports. Each data category uses a different type of key material: tenant secrets for deriving data encryption keys, data encryption keys (DEKs) for direct encryption, or root keys for securing other keys. You upload the key for your category of data, such as search indexes, plus a second file that secures your key material during upload.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191633e79">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191633e79 ">To generate, destroy, export, import, upload, and configure key
              material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191633e79 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191633e79 ">To view and edit Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191633e79 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Before you start, make sure that you have a [BYOK-compatible certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_cert.htm&type=5&language=en_US) and have [created and wrapped your BYOK key material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_secret.htm&type=5&language=en_US).

As a best practice, back up your key material in a safe location.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

You can have up to 50 active and archived tenant secrets of each type. For example, you can have one active and 49 archived Fields and Files (Probabilistic) tenant secrets, and the same number of Event Bus tenant secrets. This limit includes Salesforce-generated and customer-supplied key material. Database Encryption keys don't contribute to this limit.

If you reach the limit, destroy an existing key before reactivating, rearchiving, or creating a callout to another one. Before destroying a key, synchronize the data that it encrypts with an active key.

#### See Also

- [How Key Material Is Stored](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_how_key_material_is_stored.htm&release=264.0.0&type=5 "The critical components of the Security Platform Encryption architecture—the KDF secrets, KDF salt, wrapping keys, and DEKs—are secured using a tiered structure that incorporates wrapped keys, signing, and key derivation.")

## Upload a Tenant Secret for Field-Level Encryption, Files, or Event Bus Data

For field-level encryption (FLE), files and attachments, or event bus data, the Shield Key Management Service (KMS) uses your tenant secret to derive your org-specific data encryption key. The tenant secret that you upload for a specific category, such as the event bus, is used to encrypt and decrypt only that data.

The upload for FLE, Files and Attachments, and Event Change Data requires two files: the encrypted key material and the hashed plaintext key material, which secures your encrypted tenant secret during upload.

1. From Setup, use the Quick Find box to find and select **Key Management**.
    
    The Key Inventory and Management page loads.
2. In the Key Inventory section, select a key type: **Fields and Files (Probabilistic)**, **Fields (Deterministic)**, or **Event Bus**.
3. Click **Bring Your Own Key**.
    
    If you're prompted to generate a certificate, choose either Self-Signed or CA Signed. If you already created certificates, you can either select one of those or create one.
4. Give your certificate a unique label, and save your work.
5. Use this certificate to prepare your key material for upload. See [Wrap BYOK Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_secret.htm&release=264.0.0&type=5 "Generate a random number as your BYOK key material. For FLE only, you also calculate an SHA256 hash of the secret and encrypt it with the public key from the BYOK-compatible certificate you generated.").
6. In the Upload Tenant Secret section, attach both the encrypted tenant secret and the hashed plaintext tenant secret. Click **Upload**.
    
    ![Upload a tenant secret for field-level encryption, files, or event bus data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_byok_upload_secrets_fle.png)
    
    This tenant secret becomes the active tenant secret. If you don't want Salesforce to derive a data encryption key for you, you can opt out of key derivation and upload your own final data encryption key. For more information, see [Opt Out of Key Derivation with BYOK](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_opt_out_derivation.htm&release=264.0.0&type=5 "For Field-Level Encryption (FLE), Files and Attachments, and Event Bus Data, you can opt out of key derivation and upload a final data encryption key (DEK). Opting out gives you even more control of the key material used to encrypt and decrypt your data.").

## Upload a Tenant Secret for Database Encryption

The Shield Key Management Service (KMS) uses your customer-supplied Database tenant secret to derive the keys used for encrypting and decrypting your data in the transactional database. This tenant secret encrypts only the data stored in the transactional database.

Generate a self-signed certificate, and then wrap your Database tenant secret with that certificate's public key. Your certificate comes with a session token that secures your tenant secret during the upload process.

1. From Setup, use the Quick Find box to find and select **Key Management**.
    
    The Key Inventory and Management page loads.
2. In the Key Inventory section, select **Database**.
3. Click **Bring Your Own Key**.
4. If prompted, enter a unique name for a new certificate and then click **Generate Certificate**. If you already have a self-signed certificate, you see details about your active certificate.
5. Click **Download Certificate and Token**.
    
    Two files download: the certificate and a session token.
6. Use this certificate to prepare your key material for upload. See [Wrap BYOK Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_secret.htm&release=264.0.0&type=5 "Generate a random number as your BYOK key material. For FLE only, you also calculate an SHA256 hash of the secret and encrypt it with the public key from the BYOK-compatible certificate you generated.").
7. In the Upload Tenant Secret section, attach your wrapped tenant secret and the session\_token.txt file associated with your certificate. Click **Upload**.
    
    ![Upload a tenant secret for Database Encryption](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_byok_upload_secrets_dbe.png)
    
    This tenant secret becomes the active tenant secret for Database Encryption.

## Upload a Data Encryption Key for Search Index Encryption

For Search Index Encryption, you upload a data encryption key (DEK) as your BYOK key material. The Shield Key Management Service (KMS) uses your DEK directly for encrypting and decrypting your data. BYOK DEKs encrypt only search indexes.

Before you can create a search index DEK, you must have an active Salesforce root key. The root key secures the DEK during routine encryption and decryption operations. When you first turn on search index encryption, Salesforce automatically generates a root key and DEK.

The upload requires two files: the encrypted key material and the session token file associated with your certificate.

1. From Setup, use the Quick Find box to find and select **Key Management**.
    
    The Key Inventory and Management page loads.
2. In the Root Key Inventory section, check that a root key exists. If a root key exists, skip these substeps and go to the next step. If you don't have a root key, generate one.
    1. Click **Generate Root Key**.
        
        The Configure a Key Management Service window appears.
        
        ![Create a root key](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_byok_create_root_key.jpg)
    2. Click **Shield Key Management Service** and then click **Done**.
        
        Salesforce begins generating your root key, which can take a while. When the root key is ready, you're notified by email. Later steps require an active Salesforce root key.
3. In the Key Inventory table, select **Search Index**.
4. Click **Bring Your Own Key**.
5. If prompted, enter a unique name for a new certificate and then click **Generate Certificate**.
6. Click **Download Certificate and Token**.
    
    Two files download: the certificate and a session token.
7. Use this certificate to prepare your key material for upload. See [Wrap BYOK Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_secret.htm&release=264.0.0&type=5 "Generate a random number as your BYOK key material. For FLE only, you also calculate an SHA256 hash of the secret and encrypt it with the public key from the BYOK-compatible certificate you generated.").
8. In the Upload Data Encryption Key section, attach both the wrapped data encryption key and the session\_token.txt file associated with your certificate. Click **Upload**.
    
    ![Upload a DEK for search index encryption](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_byok_upload_dek.png)
    
    This DEK becomes the active DEK for search indexes.
    
    From here on, the Shield KMS uses your DEK to encrypt and decrypt your users' search data.

## Upload a Root Key for Archive, Backup & Recover Next, or Data 360

For Archive, Backup & Recover Next, and Data 360, you upload a root key to Salesforce. Your root key secures the data encryption key (DEK) that encrypts and decrypts all Data 360 data stores, including Data 360's vector-based search, and backups stored at-rest. As with other BYOK keys, your root keys for each data store are exclusive to that data store.

1. From Setup, use the Quick Find box to find and select **Key Management**.
    
    The Key Inventory and Management page loads.
2. In the Root Key Inventory section, select **Archive**, **Backup & Recover**, or **Data 360**.
3. Click **Generate Root Key**.
    
    The Configure a Key Management Service box appears.
    
    ![Select the Bring Your Own Root Key option from the key management service window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_byok_select_key_type_data_360.png)
4. Click **Bring Your Own Root Key**. Then click **Next**.
5. If prompted, enter a unique name for a new certificate and then click **Generate Certificate**.
6. Click **Download Certificate and Token**.
    
    Two files download: the certificate and a session token.
7. Use this certificate to prepare your key material for upload. See [Wrap BYOK Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_secret.htm&release=264.0.0&type=5 "Generate a random number as your BYOK key material. For FLE only, you also calculate an SHA256 hash of the secret and encrypt it with the public key from the BYOK-compatible certificate you generated.").
8. In the Upload Root Key section, attach both the wrapped root key and the import\_token.txt file associated with your certificate. Click **Upload**.
    
    ![Upload a root key and import token for Data 360 or Backup & Recover Next root keys](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_byok_upload_secrets_data_360.png)
    
    The uploaded secret becomes the active root key.
    
    From here on, Data 360 uses your root key to secure the DEKs for all Data 360 data stores. Your Backup & Recover Next root key secures the DEKs that encrypt backups stored at rest.