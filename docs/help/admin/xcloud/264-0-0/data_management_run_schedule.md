---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cdc7a2ee7bf47ba78e17f73dd3fd28bff8f1a357e23c92404b0100a38e3654a
title: Set the Run Schedule for a Data Management Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_management_run_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_management_run_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a70000630fd3fdaf5ecf1101ce0f014956497c20a109016e843559ef963c458
description: Define when and how often your Data Management Policy executes against the data in your org.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Set the Run Schedule for a Data Management Policy

Define when and how often your Data Management Policy executes against the data in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19740e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19740e46 ">To create, edit, and schedule Data Management Policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19740e46 ">Manage Privacy Center Policies</td>
          </tr>
        </tbody>
      </table>

1. On the policy details page, click **Edit**.
2. Under Run Frequency, select an interval.
    - **Run Once (Manual Start)** leaves the policy run time undetermined. The policy runs only when you start it manually.
    - **Run Once (Scheduled Start)** schedules the policy to run once at a future time that you specify.
    - **Run Daily**, **Run Weekly**, **Run Monthly**, or **Run Yearly** schedules the policy to run at regular intervals, beginning at a future time that you specify. For example, select **Run Weekly** and set the start time to January 1 at 12:00 PM. The policy runs for the first time on January 1 at 12:00 PM, and then again every week at the same time.
3. Click **Save**.

You’re ready to preview your Data Management Policy.