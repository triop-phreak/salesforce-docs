---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d498d63cc9debbf133c72f69161e5c3ca4546373fa16643cae6d04e0c6d47fbb
title: How Salesforce Shield EKM Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_how_ekm_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_how_ekm_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80bebb2aced896db418ddc2ee52e5a4bc58580fea227f27745a9563751de4f83
description: With External Key Management (EKM), customers designate and use an external key management service (KMS) to manage data encryption keys (DEKs) in Salesforce. These DEKs encrypt and decrypt data. When not in use, Salesforce stores DEKs in a wrapped (encrypted) state within Shield Platform Encryption's key cache. For any encrypt or decrypt operation, Shield Platform Encryption sends the wrapped DEK to the customer's external key service, which then unwraps it and securely returns it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# How Salesforce Shield EKM Works

With External Key Management (EKM), customers designate and use an external key management service (KMS) to manage data encryption keys (DEKs) in Salesforce. These DEKs encrypt and decrypt data. When not in use, Salesforce stores DEKs in a wrapped (encrypted) state within Shield Platform Encryption's key cache. For any encrypt or decrypt operation, Shield Platform Encryption sends the wrapped DEK to the customer's external key service, which then unwraps it and securely returns it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120142e71">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120142e71 ">To generate, destroy, export, import, upload, and configure
            tenant secrets and customer-supplied key material:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120142e71 ">Manage Encryption Keys</td>

        </tr>
      </tbody>
    </table>

Customers first create a root key in their KMS. This root key initiates a policy that grants the Salesforce regional KMS permission to send requests to the external KMS to generate, wrap, and unwrap the DEK with the root key. As a part of this policy, customers create a DEK in Salesforce paired to the root key. Then Shield Platform Encryption sends a request to the customer’s KMS to generate a DEK. The external KMS wraps the DEK and sends it to Salesforce. We store the only existing copy of this wrapped DEK on the TenantSecret standard object.

When an encryption operation requires an EKM DEK, Shield Platform Encryption checks its encrypted key cache. If the unwrapped DEK isn’t present, Shield Platform Encryption requests the key service to unwrap it, which then securely sends it back. Salesforce adds the unwrapped key to the encrypted key cache for immediate use. For subsequent operations, if the unwrapped DEK is already in the cache, it's used directly for encryption and decryption. The Shield KMS includes enhanced cache controls that encrypt fetched key material with an org-specific AES 256-bit cache encryption key, ensuring secure storage. Salesforce protects the cache encryption key with HSM-protected keys and rotates them during key lifecycle events.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note On average, the cache is flushed about every 72 hours. Some internal operations flush the cache every 24 hours.