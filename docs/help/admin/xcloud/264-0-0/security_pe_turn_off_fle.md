---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af36ee7d1b1f1a214e4b3edd5d8640bb7213264647d811f002ff76ec7a2ec7a7
title: Turn Off Encryption For Standard and Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_turn_off_fle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_turn_off_fle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e969a0ef18c2b560becddea47938b253923583a9f9e4268148a33b4fa56ca6c
description: When you turn off Field-Level Encryption, Salesforce mass-decrypts the associated field values automatically. Any functionality that was limited or unavailable due to encryption gets restored.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Turn Off Encryption For Standard and Custom Fields

When you turn off Field-Level Encryption, Salesforce mass-decrypts the associated field values automatically. Any functionality that was limited or unavailable due to encryption gets restored.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47644e81">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47644e81 ">To view setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47644e81 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47644e81 ">To encrypt files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47644e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

After you submit a request to turn off Field-Level Encryption for a field, Salesforce executes the decryption process in the background. You’re notified via email when the process completes, or if errors prevent certain field values from being decrypted.

Decryption errors are most common for fields included in standard or custom indexes, as well as fields that use case-insensitive deterministic encryption. If some field values aren’t decrypted, or if you lose access to certain field data after decryption, contact Salesforce Customer Support for assistance.

Automatic decryption takes longer when you disable encryption on fields encrypted with a key that’s been archived.

Long text area and rich text area field types can’t be automatically decrypted. If you decrypt data encrypted with a destroyed key, that data can’t be mass-decrypted.

To turn off encryption for a field:

1. From the App Launcher, find and select **Shield**.
2. Go to the **Platform Encryption** tab, and then click **Field-Level Encryption**.
3. Under Fields, find the field that you want to change, and then click the dropdown menu.
4. Click **Disable Encryption**.
5. When prompted, confirm the change.