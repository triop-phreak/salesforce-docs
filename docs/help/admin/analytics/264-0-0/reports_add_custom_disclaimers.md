---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2082080ef2cc44cdc88bafb0f315b8534d07c9df940f3468dc6437de1c8b69d
title: Add Custom Disclaimers to Exported Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_add_custom_disclaimers.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_add_custom_disclaimers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 744652d9eca44b4cca32dde63ba8a1c4d7a256701eb9159e99e07a96afa30cc4
description: Control the legal and compliance language on your exported reports using custom disclaimers. Add a custom disclaimer after the standard Salesforce disclaimer to ensure compliance with corporate policies, regulatory requirements, and international standards.
products:
  - Cross Cloud
release: "264"
---
# Add Custom Disclaimers to Exported Reports

Control the legal and compliance language on your exported reports using custom disclaimers. Add a custom disclaimer after the standard Salesforce disclaimer to ensure compliance with corporate policies, regulatory requirements, and international standards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69998e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69998e84 ">To export reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69998e84 ">Export Reports</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**.
2. Select **Use Custom Disclaimer on Exported Reports**.
3. In the text field, add the custom disclaimer after the standard Salesforce disclaimer.
    
    The standard Salesforce disclaimer appears first and can’t be removed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note The text field supports up to 765 bytes. Because characters use 1 to 4 bytes depending on the language and encoding, the number of characters you can enter varies.
4. Click **Save**.
    
    The custom disclaimer appears as a footer only in Formatted Report exports (.xlsx).