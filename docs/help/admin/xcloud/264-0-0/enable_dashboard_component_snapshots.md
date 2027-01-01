---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c53fbe999a4653c9da275a9451824f70c9ca08b3137e9bf52f3556ee158ef159
title: Let Users Post Dashboard Widgets in Chatter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enable_dashboard_component_snapshots.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enable_dashboard_component_snapshots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac0976341e0e11703a72891e2469a897a7a3b24507a2e986a6d4ca7184ee8fc4
description: Dashboard widget snapshots let users post static images of dashboard widgets to Chatter feeds, making the snapshot visible to all users.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Let Users Post Dashboard Widgets in Chatter

Dashboard widget snapshots let users post static images of dashboard widgets to Chatter feeds, making the snapshot visible to all users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196551e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196551e82 ">To modify report and dashboard settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196551e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important This option lets users override dashboard visibility settings, making snapshots visible to all Chatter users. Though this makes it easy to share time-specific data without having to add people to dashboard folders, be aware that users can inadvertently post sensitive or confidential information.

1. Make sure that Chatter feed tracking for dashboards is enabled.
2. From Setup, enter Reports in the Quick Find box, and select **Reports and Dashboards Settings**.
3. Select or deselect **Enable Dashboard Component Snapshots**.