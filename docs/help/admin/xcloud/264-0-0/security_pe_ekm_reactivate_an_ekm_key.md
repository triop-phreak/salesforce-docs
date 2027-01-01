---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b5a7897646ad1b19e398b8dda72487b65d536927a2088d9ac84994a26677ce8
title: Reactivate an EKM Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_reactivate_an_ekm_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_reactivate_an_ekm_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 523403e80016a978a344b4f2c2852b82b29b832a1add7669e55a3a23f6e8417b
description: You can make a previously deactivated key active again. When a key is reactivated, data previously encrypted with the key can be decrypted and viewed.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Reactivate an EKM Key

You can make a previously deactivated key active again. When a key is reactivated, data previously encrypted with the key can be decrypted and viewed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50295e67">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50295e67 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50295e67 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. In the External Key Inventory, click **Activate** next to the key you want to activate.

Check that you can view data previously encrypted using the reactivated key. Communicate with any other key managers that the key is now reactivated.