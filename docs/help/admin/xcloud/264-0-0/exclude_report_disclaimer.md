---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 618d6c40403de25ad87ba3e536d8766ff82d89be46bf85d41c26f91b9efeed42
title: Exclude the Confidential Information Disclaimer from Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/exclude_report_disclaimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.exclude_report_disclaimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c551a808ded955102b4a2b2302eeb1bc4480e25626264a81d4c7e949d166f93
description: By default, report footers include a disclaimer that reads “Confidential Information - Do Not Distribute”. The disclaimer reminds users to be mindful of who they share reports with, helping to ensure that third parties don’t view your reports. At your discretion, exclude the disclaimer from formatted report exorts in Lightning Experience and from run pages and printable views in Salesforce Classic.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Exclude the Confidential Information Disclaimer from Reports

By default, report footers include a disclaimer that reads “Confidential Information - Do Not Distribute”. The disclaimer reminds users to be mindful of who they share reports with, helping to ensure that third parties don’t view your reports. At your discretion, exclude the disclaimer from formatted report exorts in Lightning Experience and from run pages and printable views in Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109089e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109089e82 ">To modify report and dashboard settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109089e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Reports and Dashboards Settings in the Quick Find box, then select **Reports and Dashboards Settings**.
2. Select **Exclude Disclaimer from Formatted Report Exports in Lightning Experience** and **Exclude Disclaimer from Report Run Pages and from Printable View Pages (Salesforce Classic Only)**.
3. Click **Save**.