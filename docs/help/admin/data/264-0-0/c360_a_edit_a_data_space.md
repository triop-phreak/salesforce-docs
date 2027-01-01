---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c023e8d250b30b22dfa17bbbfb858f6cf49f5db9d363b34dadc552e7460c2bc7
title: Edit or Delete a Data Space in Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_a_data_space.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_data_space.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b62b12b0fe9725e1ad5137740505d70f79b33e2fc0222e5882674a98e74ad2d7
description: You can change a data space’s name and description, but you can’t modify its prefix. You can delete a data space that you no longer need. However, you can’t delete the default data space.
products:
  - Data 360
release: "264"
---
# Edit or Delete a Data Space in Data Cloud

You can change a data space’s name and description, but you can’t modify its prefix. You can delete a data space that you no longer need. However, you can’t delete the default data space.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Data Spaces</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d31972e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31972e67 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31972e67 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you delete a data space, remove all its data model objects, data lake objects, calculated insights, identity resolution, segments, and activations. If the data space is associated with a data governance policy, remove it from the policy before deleting.

1. Go to **Data Cloud Setup**.
2. Under Data Management, click **Data Spaces**.
3. Open the data space, and click **Edit** or **Delete**
4. Make your changes, and click **Save**.