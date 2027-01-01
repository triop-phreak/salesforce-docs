---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9083e03800b529e4aed8eaa75be0efd9854770c973d8428f1e957136824870f
title: Edit or Delete a Custom Report Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reports_manage_report_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reports_manage_report_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43232766c94c0a1474dfa94c4583d46bfb53d04129570c7bbaf7fb1551a942ba
description: You can update or delete a custom report type. When you delete a custom report type, you can’t restore it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Edit or Delete a Custom Report Type

You can update or delete a custom report type. When you delete a custom report type, you can’t restore it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58613e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58613e79 ">To edit custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58613e79 ">Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58613e79 ">To delete custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58613e79 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Reports and Dashboards Settings, and select **Report Types**.
2. To edit a custom report type.
    
    - In the legacy builder, click **Edit** next to the custom report type name.
    - In the enhanced builder, click ![Action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/action_menu.png) next to the custom report type name and select **Edit**.
    
    You can edit a report type’s description, availability, and layout. Although you can change the object relationships, this change impacts existing reports created with the custom report type.
3. To permanently delete a custom report type.
    
    - In the legacy builder, click **Del** next to the custom report type name.
    - In the enhanced builder, click ![Action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/action_menu.png) next to the custom report type name and select **Delete**.
    
    When you delete a custom report type, all reports based on it are also deleted. Dashboard components created from a report based on the deleted custom report type display an error message when viewed.