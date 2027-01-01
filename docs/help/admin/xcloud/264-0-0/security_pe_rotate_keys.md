---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d38fddb98ad63c50b8a53735a36e02b61c649670c2fef42d2555a6d42f855ed
title: Rotate Your Encryption Key Material
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_rotate_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_rotate_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65e9c340423aa2fcfa46b0b65241be206527aa3aee07b351ca2f03235f67ac5c
description: You control the lifecycle of your data encryption keys by controlling the lifecycle of your key material. Salesforce recommends that you regularly generate or upload new Shield Platform Encryption key material. When you rotate key material, you replace it with either Salesforce-generated key material or key material that you supply.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Rotate Your Encryption Key Material

You control the lifecycle of your data encryption keys by controlling the lifecycle of your key material. Salesforce recommends that you regularly generate or upload new Shield Platform Encryption key material. When you rotate key material, you replace it with either Salesforce-generated key material or key material that you supply.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127490e86">User
                Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127490e86 ">To generate, destroy, export, import, upload, and configure
                tenant secrets and customer-supplied key material:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127490e86 ">Manage Encryption Keys</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

To decide how often to rotate, consult your security policies. Rotation frequency depends on the key type and environment. A key’s rotation interval is the minimum amount of time allowed between rotations. For example, if you generated a tenant secret with a 24-hour rotation interval at 9 am, you can generate or upload another tenant secret after 9 am the next day.

Key Material Rotation Intervals    
| Key Material | Key Type | Production Environments | Sandbox Environments |
| --- | --- | --- | --- |
| Fields and Files (Probabilistic) | Tenant Secret | 24 hours | 4 hours |
| Fields (Deterministic) | Tenant Secret | 7 days | 4 hours |
| Database | Tenant Secret | 3 months | No restriction |
| Analytics | Tenant Secret | 24 hours | 4 hours |
| Event Bus | Tenant Secret | 7 days | 7 days |
| Search Index | Tenant Secret | 7 days | 7 days |
| Search Index | Data Encryption Key (DEK) | 7 days | 7 days |
| Salesforce | Root Key | No restriction | No restriction |
| Salesforce (for Archive, Data 360, and Salesforce Backup & Recover Next data) | Root Key | 3 months | 3 months |

Key Material Statuses  
| Key Type | Key Statuses |
| --- | --- |
| AWS Root | Active, Activation Pending, Archived, Canceled, Inactive |
| Salesforce Root (including Data 360 and Salesforce Backup & Recover Next root keys) | Active, Archived |
| Salesforce Root (including Archive) | Active, Archived, Inactive |
| Search DEK | Active, Archived, Destroyed |
| Tenant Secret | Active, Archived, Destroyed |

A key’s status means the same thing regardless of key type.

Active

The key encrypts and decrypts new and existing data.

Activation Pending

Salesforce generated the key, but another activation process hasn’t finished.

Archived

The key can’t encrypt new data. The key can decrypt data that it encrypted when it was active.

Canceled

The root key activation process is canceled.

Destroyed

The key can’t encrypt or decrypt data. You can’t access encrypted data or download files and attachments encrypted with this key.

Inactive

The root key is present but inactive, which prevents DEKs that it controls from encrypting and decrypting data.

## Rotate Root Keys and Data Encryption Keys

Shield Platform Encryption encrypts some data stores with key pairs composed of a root key and a data encryption key (DEK). Depending on the data store, you can rotate one or both keys in a key pair. Rotating root keys, which secure DEKs, can help you meet your compliance requirements for key handling. For data stores that allow for customer-managed DEKs, such as search indexes, you can also rotate DEKs. When you rotate a root key, the new root key becomes the active root key. Archived root keys continue to secure existing DEKs. When you rotate a DEK, it’s secured by the active root key.

1. From Setup, in the Quick Find box, enter Key Management, and then select **Key Management**.
2. In the Root Key Inventory, select a root key type tab. Click **Generate Root Key**, and then follow the prompts for generating a new root key.
    
    The new root key becomes the active root key and is used to secure new DEKs. Archived root keys continue to secure older DEKs that were generated when those root keys were active.
3. In the Key Management Table, select a key type tab. If that key type supports DEKs, you see the option to rotate the DEK. Click **Generate DEK**.
    
    The new DEK becomes the active DEK. It’s secured by the active root key and encrypts new data from that time onward. Archived DEKs continue to decrypt data that they had encrypted. Archived DEKs are secured by the root key that was active when the DEK was generated.

## Rotate Tenant Secrets

As with other key material, rotate Shield Platform Encryption tenant secrets to help you stay in alignment with your security and compliance obligations.

The key derivation function uses a primary secret (KDF seed, formerly master secret), which is rotated with each major Salesforce release. Primary secret rotation doesn’t affect your encryption keys or your encrypted data until you rotate your tenant secret.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. In the Key Management Table, select a key type.
3. Check the status of the data type’s tenant secrets.
4. Click **Generate Tenant Secret** or **Bring Your Own Key**. If you’re using a tenant secret of your own, upload your encrypted tenant secret and tenant secret hash.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note
    
    You can have up to 50 active and archived tenant secrets of each type. For example, you can have 1 active and 49 archived Fields and Files (Probabilistic) tenant secrets, and the same number of Analytics tenant secrets. This limit includes Salesforce-generated and key material that you supply. Database tenant secrets are not included as part of this limit.
    
    If you run into this limit, destroy an existing key before reactivating, rearchiving, or creating a callout to another one. Before destroying a key, synchronize the data it encrypts with an active key.
5. When generating a new Fields (Deterministic) tenant secret, a window opens. Read the information in the window, and select the two checkboxes to acknowledge the requirements and data synchronization risks. Then click **Generate Tenant Secret**.
6. If you want to re-encrypt field values with your active key material, synchronize new and existing encrypted data under your most recent and keys. You can sync data from the Encryption Statistics and Data Sync page in Setup.

#### See Also

- [API Guide: TenantSecret](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_tenantsecret.htm)
- [Synchronize Your Data Encryption with the Background Encryption Service](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_mass_encryption.htm&release=264.0.0&type=5 "Periodically, you change your encryption policy. Or you rotate your keys. To get the most protection out of your encryption strategy with Shield Platform Encryption, synchronize new and existing encrypted data under your most recent encryption policy and keys. You can do this yourself or ask Salesforce for help.")