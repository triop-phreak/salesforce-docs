---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c66a1cbc7598043eaa01d987568aff32d8f072ec0e52f5f64268cbc33c659e7c
title: Schedule a Recurring Scan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_schedule_scan_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_schedule_scan_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e42b142ff0e2d23e894cc704e7453659c255acc988c4e7936989d39460f7ba62
description: Schedule recurring scans to eliminate manual effort and ensure continuous oversight. Data Detect scans mitigate risks and help you to meet compliance requirements with your sensitive data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Schedule a Recurring Scan

Schedule recurring scans to eliminate manual effort and ensure continuous oversight. Data Detect scans mitigate risks and help you to meet compliance requirements with your sensitive data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

Data Detect requires the Salesforce Shield add-on subscription.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94374e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94374e74 ">To create, edit, and view Data Detect policies</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94374e74 ">Manage user access to Data Detect feature</td>

          </tr>
        </tbody>
      </table>

After you've determined that your policy is detecting sensitive data, you can designate a time frame to run it automatically. You can promptly address issues and maintain data security through scheduled scan notifications.

Select a time frame that meets your company compliance, audit schedule, or other sensitive data detection need.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note When creating a scan policy, know your limits. These limits include no account objects in person account-enabled orgs. Users can only view and scan objects that they have access to. For selected objects, Data Detect scans ‌these fields: text, Long Text, Long Text Area, Text (Encrypted), and rich text (only plain text is scanned for sensitive information) in standard and custom objects.

1. From the Policies tab, locate and select a policy you want to set for recurring scans.
2. Select **Scan Scheduler**, then click **Edit**.
3. Select **Recurring Scans** scan frequency.
4. Select one of the options:
    - **Weeks:** Runs a scan on a weekly basis. Select how often to repeat the scan and what day of the week to run it.
    - **Months (by Date):**Runs a scan on a monthly basis. Select how often to repeat the scan and what day of the month to run it.
    - **Months (by Day):** Runs a scan on a monthly basis. Select how often to repeat the scan and what day of the week and week of the month to run it.
    - **Years:** Runs an annual scan. Select what month and date to run it.
5. The preview summarizes your selections. Use this to check your work and make and changes if necessary. Save your changes when ready.

Your recurring scan is set. You can continue to edit other parts of your policy, or close it.