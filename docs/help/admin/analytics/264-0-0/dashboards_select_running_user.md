---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef9be9796acb74bff89b8cc235887f55c774d38f9afc165b50a90571828aaf59
title: Configure Dashboard Data Visibility in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_select_running_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_select_running_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0fd13237657e4a459c07a23213c740fc5876ebf2f0220eb36a66b9afe84083e
description: To specify which data to display in a dashboard, select a running user.
products:
  - Cross Cloud
release: "264"
---
# Configure Dashboard Data Visibility in Salesforce Classic

To specify which data to display in a dashboard, select a running user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d54103e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54103e77 ">To choose a different running user for a dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54103e77 ">View My Team’s Dashboards OR View All Data</td>

          </tr>
        </tbody>
      </table>

1. Edit a dashboard.
2. Next to View dashboard as, click ![View dashboard button icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_builder_group_menu_arrow.png).
3. Select a running user type. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d54103e120-option">Running User</th>

            <th style="vertical-align:bottom;text-align:left;" id="d54103e120-desc">Visibility</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d54103e120-option" id="d54103e133">Run as specified user</th>

            <td style="vertical-align:top;" headers="d54103e120-desc d54103e133">The dashboard uses the security settings of the specified user. All viewers with
              access to the dashboard see the same data, regardless of their own security settings.<p>To
                see all available users, enter <kbd>*</kbd>.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d54103e120-option" id="d54103e147">Run as logged-in user</th>

            <td style="vertical-align:top;" headers="d54103e120-desc d54103e147">The dashboard viewer sees data based on their own access to data. This type of
              dashboard is called a dynamic dashboard because it changes based on the viewer’s
              privileges.<p>If you don’t have Manage Dynamic Dashboards permission, you can’t select this
                option.</p>
            </td>

          </tr>
        </tbody></table>
4. To enable viewers with permission to change the running user on the dashboard view page, select **Let authorized users change running user**.
5. Click **OK**.
6. For View dashboard as, enter a running user.
7. Save your changes.