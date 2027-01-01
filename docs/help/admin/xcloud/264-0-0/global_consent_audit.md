---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 547b0f5e8e2bf16e221e7aa3f81999ac112ffbef50a621fbd6fc1b3200e3ef04
title: Review the Consent Audit Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_audit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_audit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6f99072ee8f078532f44ed7b18dc0b63f753b9b3a5cc32628b6a55353666e14
description: Look up a consent record and review the full history of how its consent status has changed.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Review the Consent Audit Log

Look up a consent record and review the full history of how its consent status has changed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7550e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7550e66 ">To review the consent audit log:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7550e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

Use the Consent Audit Log to confirm a data subject's current consent or to trace when and how it changed.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Consent Audit Log**.
3. From the **Global Consent Definition** list, select the definition for the records you want to find.
4. Enter a **Data Subject ID**, a **Contact Point**, or both, and then click **Search**.
5. In the **Results** list, find the consent record you want to view, and then click **View History**.
6. In the **History** section, review each consent status change, along with its source and date.
7. To download the record's history, click **Export Audit Log**.