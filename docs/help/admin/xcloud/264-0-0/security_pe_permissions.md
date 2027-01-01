---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47babd902ec0ed87788c028c60ef8162c45d51d7a75df13604aa426aa24ecc43
title: Which User Permissions Does Shield Platform Encryption Require?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b282333099e11766c8a059042ac32596762ac41cc8b73d394d4a081ecbc8c915
description: Assign permissions to users according to their roles regarding encryption and key management. Some users need permission to select data for encryption, while other users require combinations of permissions to work with certificates or key material. Enable these permissions for user profiles just like you do for any other user permission.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Which User Permissions Does Shield Platform Encryption Require?

Assign permissions to users according to their roles regarding encryption and key management. Some users need permission to select data for encryption, while other users require combinations of permissions to work with certificates or key material. Enable these permissions for user profiles just like you do for any other user permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:75.40983606557377%">
          <col style="width:24.590163934426233%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84101e92">Key Management Task</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d84101e95">Required Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key Management Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d84101e92 ">View Platform Encryption Setup pages </td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d84101e95 ">
              <p>Customize Application</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key Management Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d84101e92 ">Generate, destroy, export, import, and upload tenant secrets and
              customer-supplied key material</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d84101e95 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="Key Management Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d84101e92 ">Query the TenantSecret object via the API</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d84101e95 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="Key Management Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d84101e92 ">Edit, upload, and download HSM-protected certificates with the Shield Platform
              Encryption Bring Your Own Key service</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d84101e95 ">
              <p>Customize Application </p>
              <p>Manage Certificates</p>
              <p style="margin-bottom:0;">Manage Encryption
                Keys</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key Management Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d84101e92 ">Enable features on the Encryption Settings page</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d84101e95 ">
              <p>Customize Application</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Salesforce automatically enables the Customize Application and Manage Certificates permissions for users with the System Administrator profile.

You can also require admins to have the Manage Encryption Keys permission to complete encryption policy tasks such as encrypting fields and specific data stores, or changing a field’s encryption scheme. This restriction applies to actions taken through the API or the Salesforce UI. To turn on this feature, you must have the Manage Encryption Keys permission.

1. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
2. In the Advanced Encryption Settings section, turn on **Restrict Access to Encryption Policy Settings**.
    
    To turn on Restrict Access to Encryption Policy Settings via Metadata API, see [PlatformEncryptionSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformencryptionsettings.htm).

#### See Also

- [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US)
- [_Metadata API Developer Guide_: EncryptionKeySettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_encryptionkeysettings.htm)
- [_Metadata API Developer Guide_: PlatformEncryptionSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformencryptionsettings.htm)