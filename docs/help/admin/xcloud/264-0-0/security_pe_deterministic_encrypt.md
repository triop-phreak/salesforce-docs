---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 884471a6b9f837a4c619c3a6d904564e7bb2b5bf9a0a35629eb9e4c4fe515e21
title: Encrypt Data with the Deterministic Encryption Scheme
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_deterministic_encrypt.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deterministic_encrypt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a333fe861fd615c1f3fca006e5a75b85f9b44c16ef8ef60dd2cadb2e11ca1e9b
description: Generate key material specific to data encrypted with deterministic encryption schemes. You can apply either case-sensitive deterministic encryption or case-insensitive deterministic encryption schemes to your data, depending on the kind of filtering that you want to perform. When you apply a deterministic encryption scheme to a field or change between deterministic encryption schemes, synchronize your data. Syncing data makes sure that your filters and queries produce accurate results.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt Data with the Deterministic Encryption Scheme

Generate key material specific to data encrypted with deterministic encryption schemes. You can apply either case-sensitive deterministic encryption or case-insensitive deterministic encryption schemes to your data, depending on the kind of filtering that you want to perform. When you apply a deterministic encryption scheme to a field or change between deterministic encryption schemes, synchronize your data. Syncing data makes sure that your filters and queries produce accurate results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153800e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153800e80 ">To generate, destroy, export, import, and upload tenant secrets and
              customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153800e80 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153800e80 ">To enable Deterministic Encryption:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153800e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

We recommend that you make deterministic encryption key rotation and encryption scheme changes during non-peak usage hours. Avoid these tasks during long-running jobs. To reduce the chance of an incomplete sync operation, sync data to your new tenant secret as soon as you create it.

1. If you don’t already have an active Fields and Files (Probabilistic) tenant secret, generate one.
    - From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**. Turn on **Generate Initial Probabilistic Tenant Secret**. This path is the fastest because you can stay on the Encryption Settings page to generate your deterministic tenant secret.
    - Optionally, generate this tenant secret on the Key Management page. From Setup, in the Quick Find box, enter **Key Management**, and then select **Key Management**. In the Key Management Table, select **Fields and Files (Probabilistic)**. Then generate or upload a tenant secret.
2. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
3. In the Advanced Encryption Settings section, turn on **Generate Initial Deterministic Tenant Secret**.
    
    You can also enable deterministic encryption programmatically. For more information, see [PlatformEncryptionSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformencryptionsettings.htm) in the Metadata API Developer Guide.
4. Enable encryption for each field, and choose a deterministic encryption scheme. How you do that depends on whether it’s a standard field or a custom field.
    
    - For standard fields, from Setup, select **Encryption Settings**. In the Advanced Encryption Settings section, click **Select Fields**. The Encrypt Standard Fields page opens. For each field that you want to encrypt, select the field name, and then choose either **Deterministic—Case Sensitive** or **Deterministic—Case Insensitive** from the Encryption Scheme list.
        
        ![Choose an encryption scheme when you encrypt a standard field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_encryption_scheme.png)
    - For custom fields, open the Object Manager and edit the field that you want to encrypt. Select **Encrypt the contents of this field**, and select an encryption scheme.
        
        ![Choose an encryption scheme when you encrypt custom fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_deterministic_custom_field.png)
    
    You can mix and match probabilistic and deterministic encryption, encrypting some fields one way and some fields the other.
    
    You receive an email notifying you when the enablement process finishes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Expect the enablement process to take longer when you apply deterministic encryption to a field with a large number of records. To support filtering, the enablement process also rebuilds field indexes.
5. When you apply or remove deterministic encryption to a field, it’s possible that existing data in that field doesn’t appear in queries or filters. To apply full deterministic functionality to existing data, synchronize all your data with your active key material as soon as possible. For more information, see [Synchronize Your Data Encryption with the Background Encryption Service](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_mass_encryption.htm&release=264.0.0&type=5 "Periodically, you change your encryption policy. Or you rotate your keys. To get the most protection out of your encryption strategy with Shield Platform Encryption, synchronize new and existing encrypted data under your most recent encryption policy and keys. You can do this yourself or ask Salesforce for help.").

#### See Also

- [_Metadata API Developer Guide_: PlatformEncryptionSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformencryptionsettings.htm)