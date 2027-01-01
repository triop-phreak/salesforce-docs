---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 359e40bad6ea33fc0b24d376ede0c21af424339b6a9d281b03ea8a2a2e3f969f
title: Install the Salesforce Backup Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_restore_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6acb59a46f1487f1d81f4d3d410f747f1b4f0d27242792481959d5f4e3b79b59
description: Salesforce Backup is a managed package that you install by using the link from your subscription order form.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Install the Salesforce Backup Managed Package

Salesforce Backup is a managed package that you install by using the link from your subscription order form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Backup &amp; Recover add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112226e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112226e72 ">To install the Salesforce Backup managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112226e72 ">
              <p>Modify All Data </p>
              <p>AND</p>
              <p style="margin-bottom:0;">System Administrator</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Salesforce Backup. Read about Backup & Recover in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Before you install the Salesforce Backup managed package, assign the Modify All Data permission to the integration user. Automated processes via the integration user require access to all supported objects.

1. Find the order form that your organization received when you purchased Backup and Restore. It contains the installation URL.
2. Click the URL, and then download the Salesforce Backup managed package.
3. From the Managed Package page, select **Install for Admins Only**. If you’re prompted to approve third-party access, select **Yes, grant access to these third-party web sites**, and then click **Continue**. Although `dev2.sf.k8phoenix.com` isn’t a third-party URL, Salesforce uses this domain to support the backup and restore process.
    
    ![Approve the installation the Managed Package for Admins Only](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/backup_restore_install_confirm.png)
    
    You receive an email notification that the package is installed.