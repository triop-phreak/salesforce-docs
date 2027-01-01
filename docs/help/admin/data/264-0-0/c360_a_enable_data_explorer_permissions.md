---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 829fe5a9d4e9fa0e4eabc39d5aab7ad095bb864b66df3eeca6e374ab1b06de85
title: Grant or Remove Access to Data Explorer or Profile Explorer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_enable_data_explorer_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_enable_data_explorer_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f56169525ff3287a3e379b84bf36feaf8e7770b8588e6b08ecedc9df950bd2bd
description: Data Explorer and Profile Explorer are enabled by default for Data 360 admins and data aware specialists. To make them available to users in other roles, or to remove access from roles that have it by default, create custom permission sets.
products:
  - Data 360
release: "264"
---
# Grant or Remove Access to Data Explorer or Profile Explorer

Data Explorer and Profile Explorer are enabled by default for Data 360 admins and data aware specialists. To make them available to users in other roles, or to remove access from roles that have it by default, create custom permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d170202e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170202e53 ">To create permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170202e53 ">Manage Profiles and Permission Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170202e53 ">To assign permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170202e53 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>
          </tr>
        </tbody>
      </table>

1. Clone an existing Data 360 permission set.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Clone one of the existing Data 360 permission sets and give it a unique name. For example, Data Cloud Marketing Manager Data Explorer Users.
        
        Cloned permission sets grant the same permissions as the set they were cloned from. Clone different permission sets to match each role your users have in Data 360.
    3. Click **Save**.
2. Edit the permissions in your new permission set.
    1. Find the new permission set on the list of permission sets. Click its name.
    2. Click **System Permissions**, then click **Edit**.
    3. To enable access to Data Explorer, select **Access Data Cloud Data Explorer**. To enable access to Profile Explorer, select **Access Data Cloud Profile Explorer**. If you're removing access, deselect the permission.
    4. Click **Save**, then confirm your changes.
3. Assign the new Data 360 permission set to users.
    1. Click **Manage Assignments**, then click **Add Assignment**. Select the users you want to add this permission to.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
        
        Note You can only add users who have a Data Cloud or Data Cloud for Marketing license.
    2. Click **Save**.