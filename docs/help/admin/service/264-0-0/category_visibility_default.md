---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6669d1b2675cb7e238a83caeea1d9143288c7d2d02f87c39d3ca4862bdd8ed4e
title: Modify Default Data Category Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/category_visibility_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.category_visibility_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f813824a0366b6b7a37aefa158bc110db8d4fa434924d6ff8a94b5a8517e8c95
description: You can edit the default data category visibility.
products:
  - Service Cloud
release: "264"
---
# Modify Default Data Category Visibility

You can edit the default data category visibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20313e59">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20313e59 ">To view categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20313e59 ">View Data Categories in Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20313e59 ">To manage data categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20313e59 ">
              <p>Manage Data Categories</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Data Categories in Setup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20313e59 ">To assign default category groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20313e59 ">Manage Data Categories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20313e59 ">To modify category group visibility for users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20313e59 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Default Data Category Visibility in the Quick Find box, then select **Default Data Category Visibility**.
    
    All active and inactive category groups are listed.
2. Pick a category group and click **Edit**.
3. To make all the categories in the category group visible by default, select **All Categories**. To make none of the categories visible by default, select **None**. To make some of the categories visible by default, select **Custom**.
4. If you chose Custom, move categories from the Available Categories area to the Selected Categories area as needed. Selecting a category implicitly includes its child and parent categories as well. Move categories from the Selected Categories area back to the Available Categories area to remove default visibility.