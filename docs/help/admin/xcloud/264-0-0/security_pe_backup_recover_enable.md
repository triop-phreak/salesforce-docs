---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a45173f9977ce3256858a1f5fd2ef0fd76371740d6db270773e3265aa4408c
title: Encrypt Data Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_backup_recover_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_backup_recover_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 999faf812d0689bfadd9d703653076b703c4f3c29b53d3798444f8659ef4af5a
description: You can encrypt data backups made with Backup & Recover Next. To encrypt data backups, turn on encryption for Backup & Recover. Salesforce creates a root key for you and begins encrypting your data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt Data Backups

You can encrypt data backups made with Backup & Recover Next. To encrypt data backups, turn on encryption for Backup & Recover. Salesforce creates a root key for you and begins encrypting your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193235e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193235e74 ">To generate, destroy, export, import, upload, and configure key
              material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193235e74 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193235e74 ">To view and edit Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193235e74 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Backup & Recover root keys encrypt backups made with Backup & Recover Next. These root keys don’t encrypt backups made with Backup & Recover for Salesforce on the Own from Salesforce Data Platform, or the legacy Salesforce Backup.

1. From Setup, use the Quick Find box to find and select **Encryption Settings**.
2. Turn on **Manage Backup & Recover Keys**.
    
    Salesforce generates a root key for you. When it’s ready, see your key on the Key Management page under the Backup & Recover tab.
3. To make your key easier to identify during audits, edit the root key’s description.
    1. From Setup, use the Quick Find box to find and select **Key Management**.
    2. In the Root Key Inventory section under the Backup & Recover tab, click **Details**.
    3. Click **Edit Description**.
    4. Add a unique description and save your work.

From now on, your Backup & Recover Next root key secures the data encryption keys that encrypt backups stored at rest.

#### See Also

- [Back Up and Recover Data with Salesforce Backup & Recover Next](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover.htm&type=5&language=en_US)