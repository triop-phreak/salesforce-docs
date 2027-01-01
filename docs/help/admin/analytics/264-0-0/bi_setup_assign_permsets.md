---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 215dbad6b76b4db379ee6c7ec1588f05b19394c42e531d9b7fb99c8972c63c34
title: Assign CRM Analytics Permission Sets to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_assign_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_assign_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1786360d62992c894b29baf70b3986de4c0995ba4c20f32623440ecbb5d88a5
description: Assign custom permission sets to one or more users—either one at a time, or in bulk—to give them access to CRM Analytics functionality.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Assign CRM Analytics Permission Sets to Users

Assign custom permission sets to one or more users—either one at a time, or in bulk—to give them access to CRM Analytics functionality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42224e25">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42224e25 ">To assign a permission set to users:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42224e25 ">Assign Permission Sets</td>
          </tr>
        </tbody>
      </table>

1. In the Setup menu, click **Users | Permission Sets** and then click **New**.
2. Click the permission set you want to assign to users. If you’ve followed the instructions in [Enable CRM Analytics and Create Service Analytics Permission Sets](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_enable_create_permset.htm&release=264.0.0&type=5 "After identifying user types, create your permission sets then enable CRM Analytics in your org."), select either the Manage CRM Analytics or View CRM Analytics permission sets.
3. Click **Manage Assignments** and click **Add Assignments**.
4. Select the users who need access to CRM Analytics, and click **Done**. When you assign the permission set to users, Salesforce _auto-assigns_ the CRM Analytics Cloud - CRM Analytics Platform _permission set license_ to those users.

Assign the Manage CRM Analytics permission set sparingly, since it provides access to all CRM Analytics features. Assign it only to users who administer or manage the CRM Analytics platform.