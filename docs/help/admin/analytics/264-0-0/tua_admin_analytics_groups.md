---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 783e0260dce04d8a357cbe3b6e285bf088a95348f57edb6a8e0d7cde1d539123
title: Create an Analytics Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_analytics_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_analytics_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0f1655a361bf224b60e5844cabd086dca51ea2dfadc5b70afc70a268ce60db8
description: Analytics groups help manage your users’ access to assets in Tableau Next.
products:
  - Tableau Next
release: "264"
---
# Create an Analytics Group

Analytics groups help manage your users’ access to assets in Tableau Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52469e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52469e56 ">To create or edit an analytics group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52469e56 ">
              <p>Manage Users</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Analytics Groups and select it.
2. Select **Create Group**.
3. For Label, enter the name used to refer to the group in the user interface. The API Name will populate based on what you enter in Label, but you can change it if you want.
4. Add a relevant description.
5. Select **Create Group**.
6. Select **Add Members**.
7. Choose and add users.