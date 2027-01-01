---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3fc9e6a5b9e06bfaff3b7ef5cd8a69f5c861f565ea5b4dc44a76d50c7bd18db
title: Change the Encryption Scheme for Standard and Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_change_fle_scheme.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_change_fle_scheme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3095a563c6c629efb6750dc6dcba8b5899299ee5938e7858589e4115bb21cde8
description: After you turn on Field-Level Encryption (FLE) for a field, you can change the encryption scheme at any time.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Change the Encryption Scheme for Standard and Custom Fields

After you turn on Field-Level Encryption (FLE) for a field, you can change the encryption scheme at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63160e81">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63160e81 ">To view setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63160e81 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63160e81 ">To encrypt files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63160e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Before you begin:

- When switching to a new encryption scheme, there are several considerations to be aware of. Understand the process and choose the best configuration for your needs. See [Switch Between Probabilistic and Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_change_encryption_mode.htm&release=264.0.0&type=5 "If you are already encrypting fields using the probabilistic encryption scheme, and have decided to switch one or more of them over to deterministic encryption you should consider your options and plan carefully.").
- If you recently rotated your keys, sync your data before switching to a new encryption scheme. Sync once again after you make the switch, regardless of your last key rotation.

To change a field’s encryption scheme:

1. From the App Launcher, find and select **Shield**.
2. Go to the **Platform Encryption** tab, and then click **Field-Level Encryption**.
3. Under Fields, find the field that you want to change, and then click the dropdown menu.
4. Click **Change Encryption Scheme**.
5. Select a new encryption scheme, and then click **Change**.
6. When prompted, confirm the change.

Salesforce executes the encryption job in the background. You receive an email when the process completes.

Next steps:

- Sync Data with [Self-Service Background Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats_sync.htm&release=264.0.0&type=5 "Synchronizing your data with your active key material keeps your encryption policy up to date. You can sync data in standard and custom fields, the Attachment—Content Body field, and for field history and feed tracking changes from the Encryption Statistics and Data Sync page in Setup. To synchronize all other encrypted data, contact Salesforce Customer Support.")

See Also

- [Differences Between Probabilistic and Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_probabilistic_deterministic_diffs.htm&release=264.0.0&type=5 "In Shield Platform Encryption, probabilistic encryption randomizes the ciphertext output each time the same plaintext is encrypted. This enhancing security by making patterns harder to discern but it also prevents filtering or exact-match searches on encrypted data. Conversely, deterministic encryption always produces the same ciphertext for a given plaintext. This allows for filtering, sorting, and equality comparisons on encrypted fields, but with a slight reduction in randomness compared to probabilistic encryption.")