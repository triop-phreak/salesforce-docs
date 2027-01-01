---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e12171701347f8e9353d12cbc00dc266d65766ee33db7102ea8cce8c4d7256ac
title: Rotate an EKM Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_rotate_an_ekm_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_rotate_an_ekm_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2876fab532e4f79f2d9689d098904813584114e228823e76089f996c58f0cb13
description: Key rotation refers to the process of updating or changing your key material. You can edit existing key materials or replace them with new ones. If you edit or update your external key, make sure to align your external key details across both Salesforce and AWS KMS.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Rotate an EKM Key

Key rotation refers to the process of updating or changing your key material. You can edit existing key materials or replace them with new ones. If you edit or update your external key, make sure to align your external key details across both Salesforce and AWS KMS.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165145e67">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165145e67 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165145e67 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

Keep these considerations in mind when rotating external keys.

- If you deactivate or destroy external keys, encrypted key material is evicted from the cache.
- If you disable, deactivate, or delete the external key or an associated Salesforce data-encryption key, related Salesforce data encrypted with that key is no longer accessible.
- As a best practice, rotate data encryption keys in sandboxes after a refresh. Rotation ensures that production and sandbox orgs use different data encryption keys. You can’t activate or deactivate in a sandbox an external key created in production.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. Click **Manage External Keys**.
3. Choose to either use the latest configuration of the current key or to use a different key.
4. Complete the steps on screen.

Store or version your old keys securely, in case you need them again someday. Communicate the change you made so others who need to know are aware.

#### See Also

- [Key Management and Rotation](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_setup.htm&type=5&language=en_US)