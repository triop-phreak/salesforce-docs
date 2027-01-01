---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f765c07c55cf1d675e5f29419e911c4620bec973d35a34b21671160dd458c69
title: Key Coordination Policy Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_set_up_key_coord_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_set_up_key_coord_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7120f525b52020c0078cc413bd6f35636e062cbc40fc07bd3fe495c65ca1b8dd
description: Track the status of both the external KMS key and the Salesforce EKM key that depends on it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Key Coordination Policy Setup

Track the status of both the external KMS key and the Salesforce EKM key that depends on it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118511e71">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118511e71 ">To generate, destroy, export, import, upload, and configure
            tenant secrets and customer-supplied key material:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118511e71 ">Manage Encryption Keys</td>

        </tr>
      </tbody>
    </table>

The relationship between the external KMS key and the Salesforce EKM key is one way. Though the EKM key refers directly to the external key, the external KMS has no reference back to the EKM key. If the external key is inadvertently deleted, encryption and decryption continue until the external key is flushed from the cache. After the external key is flushed from the cache, because the key can’t be retrieved again, no decryption of data that was encrypted with the matching EKM key is possible.

Set up an operational accounting policy that governs how the key states are communicated and managed. If you no longer need an EKM key, you can deactivate it on the Key Management page in Setup. But what do you do with the external key? We recommend that you back it up. To avoid losing access to data, document the who, what, when, where, why, and how of all your key relationships. Make that documentation available to the people who need it.

#### See Also

- [Set Up Your Encryption Policy](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt.htm&release=264.0.0&type=5 "An encryption policy is your plan for encrypting data with Shield Platform Encryption. You can choose how you want to implement it. For example, you can encrypt the entire transactional database using Database Encryption. If you want advanced key management, you can use field-level encryption to encrypt individual fields and apply different encryption schemes to those fields. Or you can choose to encrypt other data elements such as files and attachments, data in Chatter, or search indexes. Remember that encryption is not the same thing as field-level security or object-level security. Put those controls in place before you implement your encryption policy.")