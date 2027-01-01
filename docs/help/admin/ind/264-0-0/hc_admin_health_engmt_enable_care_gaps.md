---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11dafe5d8e12575c09b0012f9524dd961a3d1ba55394e8a793b3632b58aae7fb
title: Enable Care Gaps for Patient and Member Outreach
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_enable_care_gaps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_enable_care_gaps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f2b67c2da055e51c939ef0db1b0ff8152f94cde7c08f52fd03e7f2443482a7d
description: Enable Care Gaps and provide the required permission for marketing teams to access the tasks that a patient or member has to complete to close open care gaps.
products:
  - Health
release: "264"
---
# Enable Care Gaps for Patient and Member Outreach

Enable Care Gaps and provide the required permission for marketing teams to access the tasks that a patient or member has to complete to close open care gaps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d231217e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231217e67 ">To give object-level access: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231217e67 ">View Setup and Configuration AND Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integrated Care Management and select **Integrated Care Management Settings**.
2. Turn on the Care Gaps setting.
3. In the Quick Find box, enter Permission Sets and select **Permission Sets**.
4. Select the Data Cloud Salesforce Connector permission set, and click **System Permissions**.
5. Enable **Permission to access the Action Plans feature**.
6. Save your changes.
7. From Object Manager, find and select **Action Plan**.
8. Click **Object Access**, then click the **Profiles** tab.
9. Click **Edit** and select **View All Records** for the profiles assigned to your users.