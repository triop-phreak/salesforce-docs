---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80f29629603af8f64142eb5c2b5781147c966e127de8f0ef769b309cf963a339
title: Disable Formulas in Exported Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_disable_formulas_in_exported_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_disable_formulas_in_exported_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7572b93d12d31ac1d25d37fa7b7b209f3f142055a10760fa0ca1bc8ea68978
description: Disable formulas in reports exported as a CSV file or an excel file by adding a straight apostrophe (') before field values that start with characters such as equals (=), plus (+), minus (-), and so on. This prevents spreadsheet programs from misinterpreting these cell values as formulas and reduces security risks.
products:
  - Cross Cloud
release: "264"
---
# Disable Formulas in Exported Reports

Disable formulas in reports exported as a CSV file or an excel file by adding a straight apostrophe (') before field values that start with characters such as equals (=), plus (+), minus (-), and so on. This prevents spreadsheet programs from misinterpreting these cell values as formulas and reduces security risks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11671e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11671e84 ">To export reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11671e84 ">Export Reports</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**.
2. Select **Disable Formulas in Exported Reports**.
3. In the text box, along with the default characters such as =, +, -, @,\\t, and \\r, you can enter additional characters to detect at the start of field values using commas to separate them. Multiple characters without commas in between, for example %&+, are not supported.
    
    This setting adds a straight apostrophe (') to the start of cell values in reports exported as CSV or excel files if those values begin with any of the characters specified in the text box.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note The default characters (=, +, -, @,\\t, and \\r) cannot be deleted from the text box.