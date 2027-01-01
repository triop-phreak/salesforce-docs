---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a61353a505aee1898fda7cbc798345b6ffd8776b69d7d771daea0129ea02beec
title: Deactivate an EKM Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_deactivate_an_ekm_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_deactivate_an_ekm_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ca85eefa629186a531cb44e3a65e7e26b6466bd9cb1f6e2fcb49707231fffdc
description: When you want to revoke all access to encrypted data, or rotate keys as a part of planned maintenance, you can deactivate key material. The effect of deactivating key material is similar to that of deleting a key. Your data remains encrypted, but it can’t be decrypted.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Deactivate an EKM Key

When you want to revoke all access to encrypted data, or rotate keys as a part of planned maintenance, you can deactivate key material. The effect of deactivating key material is similar to that of deleting a key. Your data remains encrypted, but it can’t be decrypted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127202e67">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127202e67 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127202e67 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

Consider the effect on your users and data of deactivating the EKM key. Data encrypted with the key isn’t decryptable. Make sure that the data you need is synchronized to a different key.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. In the External Key Inventory, click **Details** for the key you want to deactivate.
3. In the pane that opens, review the information. Then click either **Never Mind** or **Deactivate External Key**.

Communicate with any other key managers that the key is now deactivated. Be alert for users reporting an inability to access encrypted data they could see previously.