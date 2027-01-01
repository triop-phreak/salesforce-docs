---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 819d2a36f677856d2e239aade32a070acd94066109565884cfb656262771299f
title: Encrypt Search Index Files with a Root Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_search_encryption_enable_seas.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable_seas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e63cc64dae1a4b69ed0c37bddb1f67674ca62c03715df87a3ba8fb204d73240
description: In orgs that use the updated search index framework, you use a DEK that’s secured by a root key in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt Search Index Files with a Root Key

In orgs that use the updated search index framework, you use a DEK that’s secured by a root key in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158276e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158276e74 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158276e74 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

With the Spring ‘24 release, we began migrating Hyperforce orgs to a new search index encryption architecture. This architecture, available only for Hyperforce orgs, gives you with the ability to control the root key that generates and encrypts the data encryption key (DEK) for your search indexes. The migration is gradual, so it’s possible that you’re still using the legacy search index encryption. We notify you when your org is using the new architecture.

For orgs that use the updated search index framework, we create the first root key and data encryption key (DEK). Your search indexes are then generated using the new architecture with the new DEK. The old search index tenant secrets are used only until the new search index framework is in place. After your indexes have been reindexed by using the new framework, your old search index tenant secrets are no longer used.

Your search index encryption root key and DEK are both visible on the Key Management page in Setup. The root key that secures a DEK is visible in the Key Management Table. Just like other keys in Salesforce, you can rotate root keys and DEKs for control over your key lifecycle and encryption policy.

Search index DEKs are never stored unwrapped. When needed, they’re unwrapped by the root key and cached for immediate use by the search index service.

1. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
2. In the Encryption Policy section, turn on **Encrypt Search Indexes**.
    
    Salesforce begins creating your root key and DEK. You’re notified when the new DEK is ready.
3. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
4. In the Key Management Table, select **Search Index**.
    
    Review the page. When the new DEK is Active, your search indexes are being encrypted.

#### See Also

- [Learn About Search Indexes](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_index_about.htm&release=264.0.0&type=5 "Except for Data 360, Salesforce products use traditional keyword indexing and store these keywords at rest in search index files. Shield Platform Encryption Add another layer of defense for personally identifiable information (PII) or other sensitive data that users search for. Encryption keeps tokenized search indexes unreadable to unauthorized parties if the indexes are compromised.")