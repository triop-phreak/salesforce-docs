---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20cd88821a2bc0f57d9568b80f4335e33ba2475f5b96d425b0c39b16e7050fd5
title: Encrypt Archived Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_archive_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_archive_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05d9e16cf600a3be600ccee5aa2bb7cc0acdbcc46247181f360c2e1d8058abb6
description: When you turn on encryption for Archive in Setup, Salesforce creates a root key dedicated to your org’s data archives and begins encrypting your data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt Archived Data

When you turn on encryption for Archive in Setup, Salesforce creates a root key dedicated to your org’s data archives and begins encrypting your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption and the Archive add-on license in Hyperforce.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120330e73">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120330e73 ">To generate, destroy, export, import, upload, and configure key
              material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120330e73 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120330e73 ">To view and edit Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120330e73 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Archive root keys encrypt archived types in the native Archive app. Root keys don’t encrypt data archives made with the Own from Salesforce Archive managed package or legacy Salesforce Archive.

1. From Setup, use the Quick Find box to find and select **Encryption Settings**.
2. Turn on **Manage Archive Keys**.
    
    Salesforce generates a root key for you. When it’s ready, see your key on the Key Management page under the Archive tab.
3. To make your key easier to identify during audits, edit the root key’s description.
    1. From Setup, use the Quick Find box to find and select **Key Management**.
    2. In the Root Key Inventory section under the Backup & Recover tab, click **Details**.
    3. Click **Edit Description**.
    4. Add a unique description and save your work.

From now on, your Archive root key secures the data encryption keys that encrypt archived data.