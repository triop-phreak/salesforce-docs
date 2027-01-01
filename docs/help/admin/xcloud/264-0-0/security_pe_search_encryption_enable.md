---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78127446e6f007c2986ec5e5f27d0c6cfa88d48257898dec1b17b682cb02aed3
title: Encrypt Search Index Files with a Tenant Secret
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_search_encryption_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 084d38e2f1ebacfc811779226de0df70467951e8963bbf273e326f571816bc9d
description: In orgs that don't yet use the updated search index framework, use a tenant secret in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt Search Index Files with a Tenant Secret

In orgs that don't yet use the updated search index framework, use a tenant secret in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Some orgs use the newer search index encryption functionality. To confirm the encryption type for your org, see [Encrypt Search Index Files with a Root Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable_seas.htm&release=264.0.0&type=5 "In orgs that use the updated search index framework, you use a DEK that’s secured by a root key in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153665e87">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153665e87 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153665e87 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. In the Key Management Table, select **Search Index**.
3. Select **Generate Tenant Secret**.
    
    This new tenant secret encrypts only the data stored in search index files.
4. Back up your new key. If your key is destroyed by mistake, your search index is unusable.
    
    See [Shield Platform Encryption Best Practices](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_best_practices.htm&release=264.0.0&type=5 "Take the time to identify the most likely threats to your org. This process helps you distinguish data that needs encryption from data that doesn’t, so that you can encrypt only what you need to. Make sure that your tenant secret and keys are backed up, and be careful who you allow to manage your secrets and keys.").
5. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
6. In the Encryption Policy section, turn on **Encrypt Search Indexes**.
    
    Your search indexes are now encrypted with the active Search Index tenant secret.