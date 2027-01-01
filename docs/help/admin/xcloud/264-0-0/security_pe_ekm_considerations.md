---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 665ce6608b365b1da372b5bb18ceb3df0ff84db9b8622ccb1173e252796f3534
title: Shield External Key Management Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 290486e95db3c4f138de43cf50a92c3cbc0573ff8baa7702f26019b73fe16157
description: Your Salesforce implementation depends on your external keys to encrypt and decrypt your data. If the key status changes, your users can permanently lose access to encrypted data. Take these considerations into account when managing your external keys.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Shield External Key Management Considerations

Your Salesforce implementation depends on your external keys to encrypt and decrypt your data. If the key status changes, your users can permanently lose access to encrypted data. Take these considerations into account when managing your external keys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119087e71">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119087e71 ">To generate, destroy, export, import, upload, and configure
            tenant secrets and customer-supplied key material:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119087e71 ">Manage Encryption Keys</td>

        </tr>
      </tbody>
    </table>

- Make sure that your encryption policy includes key-rotation and key-backup strategies as safeguards against unplanned key loss. Deactivate operations evict encrypted key material from the cache. If an external key or its associated Salesforce data encryption key (DEK) is disabled or deactivated, you can’t access the data encrypted with those keys.
- You can use external keys created in production to decrypt data in a sandbox, but you can’t activate or deactivate those production keys in a sandbox. Create a root key for the sandbox and rotate sandbox DEKs immediately after a refresh. Rotation makes sure that production and sandbox orgs use different DEKs and that you have full control over each of them.
- If a key isn’t available on the external key management service (KMS) and the key is flushed from the cache, Shield Platform Encryption can’t perform encrypt and decrypt operations. Users who try to access encrypted data see three question marks (???) instead of the ciphertext. Any attempts to write data to encrypted fields fail. Users see an error message that says the key is unavailable.
- When the external key isn’t available, we change the status of the key to Unavailable. This means that we stop trying to call the external KMS to get the key. You can [check the connection](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_check_connection.htm&release=264.0.0&type=5 "You can check the connection between Salesforce and your external key management service. This information can help you troubleshoot problems when you configure your key policy.") to attempt to reconnect to the key and update its status.
- Platform Encryption for Data 360 manages only External Key Management (EKM) root keys, not DEKs.
- You can’t use EKM to encrypt Backup & Recover Next data.
- With standard Shield Platform Encryption, you can use different keys to encrypt different categories of data like fields, search indexes, and files and attachments. You can only use one key for all of your Data 360 data: either an EKM root key or a Salesforce root key (also known as a customer-managed key).
- When you migrate from a customer managed key to EKM, it affects only new data in Data 360 data sources. Migrating from an EKM key back to a customer-managed key triggers a re-encryption of all data in Data 360 data sources.
- When you use EKM, you can still rotate the other types of keys in Shield Platform Encryption, such as customer-managed keys that you have uploaded or Salesforce-generated keys.

#### See Also

- [How Shield Platform Encryption Works in a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_sandboxes.htm&release=264.0.0&type=5 "Refreshing a sandbox from a production org creates an exact copy of the production org. If Shield Platform Encryption is enabled on the production org, all encryption settings are copied to the sandbox, including tenant secrets created in production. This is true for all Shield Platform Encryption features.")
- [Set Up Your Encryption Policy](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt.htm&release=264.0.0&type=5 "An encryption policy is your plan for encrypting data with Shield Platform Encryption. You can choose how you want to implement it. For example, you can encrypt the entire transactional database using Database Encryption. If you want advanced key management, you can use field-level encryption to encrypt individual fields and apply different encryption schemes to those fields. Or you can choose to encrypt other data elements such as files and attachments, data in Chatter, or search indexes. Remember that encryption is not the same thing as field-level security or object-level security. Put those controls in place before you implement your encryption policy.")
- [Check the Connection to Your EKM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_check_connection.htm&release=264.0.0&type=5 "You can check the connection between Salesforce and your external key management service. This information can help you troubleshoot problems when you configure your key policy.")
- [Connect Salesforce to AWS KMS and Create a Data Encryption Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_create_a_dek.htm&release=264.0.0&type=5 "When you configure your connection between Salesforce and AWS, you provide information about the AWS KMS key that you want Salesforce to use (key identifier, region, and description). You then generate a JSON structure and add that structure to your key policy in the AWS console for your key.")
- [EKM Prerequisites](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_prerequisites.htm&release=264.0.0&type=5 "To use EKM, you must create a data encryption key (DEK) of sufficient strength in a supported external key management service. You should also check that an external application can communicate with the key service to securely retrieve the DEK.")