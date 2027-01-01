---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28c8fdb320915b87615ab8606bbdc1f5b23aafe4b994bb6e5f4d9152286bbad8
title: Identify Territories Without Assigned Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_report_territories_with_without_assigned_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_report_territories_with_without_assigned_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bda85ca23c8bc4e7e21f0472427c04fb9245117c2310b15ad601ab013ef8238
description: Manage account assignments to sales territories by reporting on which territory models’ territories don’t include assigned accounts.
products:
  - Sales Cloud
release: "264"
---
# Identify Territories Without Assigned Accounts

Manage account assignments to sales territories by reporting on which territory models’ territories don’t include assigned accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Developer</strong> and <strong>Performance</strong> Editions and in
                <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73747e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73747e76 ">
              <span id="tm2_report_territories_with_without_assigned_accounts__d844e685"><a name="tm2_report_territories_with_without_assigned_accounts__d844e685"><!-- --></a>To run reports:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73747e76 ">
              <span id="tm2_report_territories_with_without_assigned_accounts__d844e691"><a name="tm2_report_territories_with_without_assigned_accounts__d844e691"><!-- --></a>Run Reports</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73747e76 ">
              <span id="tm2_report_territories_with_without_assigned_accounts__d844e700"><a name="tm2_report_territories_with_without_assigned_accounts__d844e700"><!-- --></a>To schedule reports:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73747e76 ">
              <span id="tm2_report_territories_with_without_assigned_accounts__d844e706"><a name="tm2_report_territories_with_without_assigned_accounts__d844e706"><!-- --></a>Schedule Reports</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73747e76 ">
              <span id="tm2_report_territories_with_without_assigned_accounts__d844e715"><a name="tm2_report_territories_with_without_assigned_accounts__d844e715"><!-- --></a>To create, edit, and delete reports:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73747e76 ">
              <p>
                <span id="tm2_report_territories_with_without_assigned_accounts__d844e721"><a name="tm2_report_territories_with_without_assigned_accounts__d844e721"><!-- --></a>Create and Customize Reports</span>
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">
                <span id="tm2_report_territories_with_without_assigned_accounts__d844e729"><a name="tm2_report_territories_with_without_assigned_accounts__d844e729"><!-- --></a>Report Builder</span>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. If you’re using Lightning Experience, click **New Report (Salesforce Classic)**, or switch to Salesforce Classic.
2. Make sure that you have a custom report type that links the Territory Models, Territories, and Territory-Assigned Records objects. Specify that the Territories object _may or may not_ have related Territory-Assigned records, and make all fields on these objects available for reporting.
3. Click the **Reports** tab, and then click **New Report**.
4. From the Territory Management category, select the custom report type created for this report.
5. Click **Create**.
6. Make sure that the Territory fields Label and Territory Model: Label appear on the report. If they do not, add them.
7. From the Filters dropdown list, select Cross Filter. Configure the filter options to show Territories without Territory-Assigned Records, and then click **OK**. Configure the filter options to show Object equals Account.
8. To show data from territory models in Active state _only_, from the Filters dropdown list, select Field Filter. Configure the filter options to show State equals Active, and then click **OK**.
9. Add any other fields you find useful for this report.
10. Save the report and run it.