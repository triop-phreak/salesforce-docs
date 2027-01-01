---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20e127441bdd48dce169e50b615854fac1ea528b8ddb19947dd6e09579105e1f
title: Set the Run Schedule for a Legacy Salesforce Archive Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_run_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_run_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2303e7a02937cd82492a0ff50b00e6ed1a316c6e0f8d59e6a72a25ec7f0cb10d
description: Define when and how often your Legacy Salesforce Archive policy executes. For example, you can choose to manually start your policy, or you can schedule it to run at regular intervals.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set the Run Schedule for a Legacy Salesforce Archive Policy

Define when and how often your Legacy Salesforce Archive policy executes. For example, you can choose to manually start your policy, or you can schedule it to run at regular intervals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Archive license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94523e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94523e46 ">To create, edit, and schedule Archive Policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94523e46 ">Manage Archive Policies</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Legacy Salesforce Archive. Read about the Archive managed package in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

1. On the policy details page, click the **Configuration** tab.
2. Under Schedule, select an option.
    - **Manual Start** leaves the policy run time undetermined. The policy runs only when you start it manually.
    - **Scheduled Start** applies an automatic run schedule that you configure.
3. If you selected Scheduled Start, choose a Run Frequency option.
    - **Run Once (Scheduled Start)** schedules the policy to run once at a future time that you specify.
    - **Run Daily**, **Run Weekly**, **Run Monthly**, or **Run Yearly** schedules the policy to run at regular intervals, beginning at a future time that you specify. For example, select **Run Weekly** and set the start time to January 1 at 12:00 PM. The policy runs for the first time on January 1 at 12:00 PM, and then again every week at the same time.
4. Click **Save**.

You're ready to preview your Archive policy.

#### See Also

- [Preview a Legacy Salesforce Archive Policy](https://help.salesforce.com/s/articleView?id=xcloud.archive_preview_policy.htm&release=264.0.0&type=5 "Generate and acknowledge a preview of your Legacy Salesforce Archive policy. Previews estimate the number of records and files that your policy affects, helping you evaluate its impact on the data in your org.")