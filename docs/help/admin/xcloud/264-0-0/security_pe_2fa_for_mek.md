---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cda6d44c7f6b45d048433b52c5ee85477284d1f34288b15e71113d2a1b122057
title: Require Multi-Factor Authentication for Key Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_2fa_for_mek.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_2fa_for_mek.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 813e63cc870b587069fb7ad331b70b0ae0e55f689008b0b5d8796cc8c26bbd49
description: Multi-factor authentication (MFA) is a powerful tool for securing access to data and resources. Salesforce requires the use of MFA for all logins to your org's user interface. In addition, you can add extra security by also requiring MFA for Shield Platform Encryption key management tasks like generating, rotating, or uploading key material and certificates.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Require Multi-Factor Authentication for Key Management

Multi-factor authentication (MFA) is a powerful tool for securing access to data and resources. Salesforce requires the use of MFA for all logins to your org's user interface. In addition, you can add extra security by also requiring MFA for Shield Platform Encryption key management tasks like generating, rotating, or uploading key material and certificates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88015e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88015e57 ">To assign identity verification for key management tasks:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88015e57 ">Manage Encryption Keys</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Make sure that you provide security administrators a way to get a time-based, one-time password. This password is their second authentication factor (in addition to their Salesforce username and password). Otherwise, they can’t complete encryption key-related tasks.

1. From Setup, in the Quick Find box, enter Identity Verification, and then select **Identity Verification**.
2. Select **Raise session to high-assurance** from the Manage Encryption Keys dropdown.
    
    All admins with the Manage Encryption Keys permission must use an additional verification method to complete key management tasks through Setup and the API.