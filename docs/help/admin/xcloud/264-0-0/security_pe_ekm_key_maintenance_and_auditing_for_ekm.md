---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ea6fa274ba4b26f7a89244156fc0adcc406fcf22dc8ae02d6de9ca0ade91a37
title: Key Maintenance and Auditing for EKM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_key_maintenance_and_auditing_for_ekm.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_key_maintenance_and_auditing_for_ekm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9597e5ac6ab2129cb2a0050da608757eae58329af83ee0e585eb7cadf491bd61
description: Common key operations include auditing, deactivating, reactivating, rotating, and checking the connection to your external keys. These operations affect the keys identified in your Salesforce setup. The original keys in the external KMS are managed by a separate external process.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Key Maintenance and Auditing for EKM

Common key operations include auditing, deactivating, reactivating, rotating, and checking the connection to your external keys. These operations affect the keys identified in your Salesforce setup. The original keys in the external KMS are managed by a separate external process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77966e71">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e71 ">To generate, destroy, export, import, upload, and configure
            tenant secrets and customer-supplied key material:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e71 ">Manage Encryption Keys</td>

        </tr>
      </tbody>
    </table>

- **[Audit an EKM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_auditing_an_ekm_key.htm&release=264.0.0&type=5)**  
    In this context, auditing means examining the details about the EKM key, such as when it was last modified. You can also view each external key’s unique policy.
- **[Deactivate an EKM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_deactivate_an_ekm_key.htm&release=264.0.0&type=5)**  
    When you want to revoke all access to encrypted data, or rotate keys as a part of planned maintenance, you can deactivate key material. The effect of deactivating key material is similar to that of deleting a key. Your data remains encrypted, but it can’t be decrypted.
- **[Reactivate an EKM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_reactivate_an_ekm_key.htm&release=264.0.0&type=5)**  
    You can make a previously deactivated key active again. When a key is reactivated, data previously encrypted with the key can be decrypted and viewed.
- **[Rotate an EKM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_rotate_an_ekm_key.htm&release=264.0.0&type=5)**  
    Key rotation refers to the process of updating or changing your key material. You can edit existing key materials or replace them with new ones. If you edit or update your external key, make sure to align your external key details across both Salesforce and AWS KMS.
- **[Check the Connection to Your EKM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_check_connection.htm&release=264.0.0&type=5)**  
    You can check the connection between Salesforce and your external key management service. This information can help you troubleshoot problems when you configure your key policy.