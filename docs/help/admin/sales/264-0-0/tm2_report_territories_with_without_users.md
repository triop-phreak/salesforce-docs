---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e533b529f43b207464b6c102871a05043ebce4434161e23a1e105c86fdddaffc
title: Identify Territories with Assigned Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_report_territories_with_without_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_report_territories_with_without_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b4be922c9c571ab3cca770834b4812a5e45e769daab951ddd4add3f6cac8c70
description: Manage user assignments to sales territories when you run reports that show which territory models’ territories include users assigned. See which assigned users belong to which territories.
products:
  - Sales Cloud
release: "264"
---
# Identify Territories with Assigned Users

Manage user assignments to sales territories when you run reports that show which territory models’ territories include users assigned. See which assigned users belong to which territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27284e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27284e73 ">
              <span id="tm2_report_territories_with_without_users__d524e685"><a name="tm2_report_territories_with_without_users__d524e685"><!-- --></a>To run reports:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27284e73 ">
              <span id="tm2_report_territories_with_without_users__d524e691"><a name="tm2_report_territories_with_without_users__d524e691"><!-- --></a>Run Reports</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27284e73 ">
              <span id="tm2_report_territories_with_without_users__d524e700"><a name="tm2_report_territories_with_without_users__d524e700"><!-- --></a>To schedule reports:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27284e73 ">
              <span id="tm2_report_territories_with_without_users__d524e706"><a name="tm2_report_territories_with_without_users__d524e706"><!-- --></a>Schedule Reports</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27284e73 ">
              <span id="tm2_report_territories_with_without_users__d524e715"><a name="tm2_report_territories_with_without_users__d524e715"><!-- --></a>To create, edit, and delete reports:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27284e73 ">
              <p>
                <span id="tm2_report_territories_with_without_users__d524e721"><a name="tm2_report_territories_with_without_users__d524e721"><!-- --></a>Create and Customize Reports</span>
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">
                <span id="tm2_report_territories_with_without_users__d524e729"><a name="tm2_report_territories_with_without_users__d524e729"><!-- --></a>Report Builder</span>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. Make sure that you have a custom report type that links the Territory Models, Territories, and Users objects. Specify that the Territory object _must_ have related Users records, and make all fields on these objects available for reporting.
2. Click the **Reports** tab, and then click **New Report**.
3. From the Territory Management category, select the custom report type created for this report, and then click **Continue** (Lightning Experience) or **Create** (Salesforce Classic).
4. Make sure that the Territory fields Label and Territory Model: Label and the Users field Full Name appear on the report. If they do not, add them.
5. To show data from territory models in Active state _only_, configure the filter options to show State equals Active.
6. Add any other fields you find useful for this report.
7. Save the report and run it.
8. To show each territory with the users assigned to it, summarize information by Territory object field Label.