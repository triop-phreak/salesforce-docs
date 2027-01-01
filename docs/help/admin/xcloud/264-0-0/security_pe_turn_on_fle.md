---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64f5a7fcb2ee40237e9164f352bcc1d6e1f89dbb3c4ec0bf4f4693df6a98c4d5
title: Turn On Encryption for Standard and Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_turn_on_fle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_turn_on_fle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aee350eae309c893a89c53221d2da386fb2d5559aa9a9a6c018880a083163b0a
description: Encrypt individual fields with Field-Level Encryption (FLE).
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Turn On Encryption for Standard and Custom Fields

Encrypt individual fields with Field-Level Encryption (FLE).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176955e81">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176955e81 ">To view setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176955e81 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176955e81 ">To encrypt files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176955e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Before you begin:

- Analyze the fields that you want to encrypt with the [field analyzer](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_analyze_fields_for_encryption_readiness.htm&release=264.0.0&type=5 "Assess the impact of encrypting individual fields with Field-Level Encryption (FLE). If a field is referenced by functions elsewhere in your Salesforce org, FLE can sometimes disrupt those functions. The field analyzer flags any encryption schemes that are blocked by existing configurations. Analyzing a field is required before you can encrypt it."). This step is required before you can turn on FLE. The analysis reveals which encryption schemes are available or blocked by other configurations in your org.

When you turn on FLE for a field, the field values in new or modified records are encrypted automatically. To encrypt field values in preexisting records, execute an encryption sync after completing this task.

You can turn on FLE for multiple fields consecutively, but not in a single bulk action. This behavior is designed to encourage a careful and conservative approach when you implement FLE, and to help reduce errors.

To turn on FLE for a field:

1. From the App Launcher, find and select **Shield**.
2. Go to the **Platform Encryption** tab, and then click **Field-Level Encryption**.
3. Under Fields, find the field that you want to encrypt, and then click the dropdown menu.
4. Click **Encrypt Field.**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note If the field hasn’t yet been analyzed, or if all encryption schemes are blocked, then this option isn’t available.
5. Select an encryption scheme, and then click **Continue**.
6. Click **Enable Encryption**.

Salesforce executes the encryption job in the background. You receive an email when the process completes.

Next steps:

- Sync Data with [Self-Service Background Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats_sync.htm&release=264.0.0&type=5 "Synchronizing your data with your active key material keeps your encryption policy up to date. You can sync data in standard and custom fields, the Attachment—Content Body field, and for field history and feed tracking changes from the Encryption Statistics and Data Sync page in Setup. To synchronize all other encrypted data, contact Salesforce Customer Support.")

See Also

- [Change the Encryption Scheme for Standard and Custom Fields](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_change_fle_scheme.htm&release=264.0.0&type=5 "After you turn on Field-Level Encryption (FLE) for a field, you can change the encryption scheme at any time.")