---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74635c0d6ccb8fa0e1cd13b3fa087d8f083d2b1b1b81a7088f79e64b48028608
title: Disable Encryption on Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_disable_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_disable_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dca38963afae1c683fb48afac06a83fbca0e6ac495795ba768d43d1c2441f42a
description: You can disable Shield Platform Encryption for fields, files, or both. You can turn field encryption on or off individually, but file encryption is all or nothing.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Disable Encryption on Fields

You can disable Shield Platform Encryption for fields, files, or both. You can turn field encryption on or off individually, but file encryption is all or nothing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119762e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119762e82 ">To view setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119762e82 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119762e82 ">To disable encryption:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119762e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When you turn off Shield Platform Encryption for a field, encrypted data is automatically mass-decrypted. The decryption starts automatically after you disable encryption for specific fields and save your changes. When data is decrypted, any functionality that was limited or unavailable when the data was encrypted is also restored. Salesforce notifies you by email when the decryption process is complete, or if errors prevent certain field values from being decrypted.

Decryption errors are most common for fields included in [standard or custom indexes](https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/ldv_deployments_infrastructure_indexes.htm), as well as fields that use case-insensitive deterministic encryption. If some field values aren’t decrypted, contact Salesforce Customer Support for assistance.

Considerations for turning off encryption:

- Automatic decryption takes longer when you disable encryption on fields encrypted with a key that’s been archived. Salesforce notifies you by email when the process finishes.
- Long text area and rich text area field types can’t be automatically decrypted. If you decrypt data encrypted with a destroyed key, that data can’t be mass-decrypted.
- If you disable Shield Platform Encryption and can’t access data in fields that were previously encrypted, contact Salesforce for help.
- The Shield app offers an improved experience for managing Field-Level Encryption, including disabling encryption for fields. See [Turn Off Encryption for Standard and Custom Fields](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_change_fle_scheme.htm&release=264.0.0&type=5 "After you turn on Field-Level Encryption (FLE) for a field, you can change the encryption scheme at any time.").

1. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
2. In the Advanced Encryption Settings section, click **Select Fields**.
3. Click **Edit**.
4. Deselect the fields that you want to stop encrypting, and save your work.
    
    Users can see data in these fields.
5. To disable encryption for files and attachments, Chatter, or other data categories, turn off those features from the Encryption Settings page, and save your work.

After your data is decrypted, functionality that Shield Platform Encryption limited or changed is restored.

#### See Also

- [Tradeoffs and Limitations of Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations.htm&release=264.0.0&type=5 "A security solution as powerful as Shield Platform Encryption doesn’t come without some tradeoffs. When your data is encrypted, it’s possible that some of your users experience limited functionality, and sometimes certain features aren’t available to them at all. As you design your encryption strategy, consider the impact on your users and your overall business solution.")
- [Set Up Your Encryption Policy](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt.htm&release=264.0.0&type=5 "An encryption policy is your plan for encrypting data with Shield Platform Encryption. You can choose how you want to implement it. For example, you can encrypt the entire transactional database using Database Encryption. If you want advanced key management, you can use field-level encryption to encrypt individual fields and apply different encryption schemes to those fields. Or you can choose to encrypt other data elements such as files and attachments, data in Chatter, or search indexes. Remember that encryption is not the same thing as field-level security or object-level security. Put those controls in place before you implement your encryption policy.")