---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b8e0be3411661deaf1bf0940fa7efe0ce39bba2c6ad420c989a5a64b27837d4
title: Enable Sharing for Store Operating Hours (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_enable_sharing_operating_hours.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_enable_sharing_operating_hours.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1512744f88565d2ab6ed46702b74c142c652256fc7fbd411043c4e7891afd556
description: To provide all users access to Operating Hours, update the default access levels for operating hours. By default, the access to operating hours objects is Private.
products:
  - Consumer Goods
release: "264"
---
# Enable Sharing for Store Operating Hours (Enhanced Model)

To provide all users access to Operating Hours, update the default access levels for operating hours. By default, the access to operating hours objects is Private.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93544e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93544e64 ">To update the sharing settings for operating hours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93544e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Update the access levels for operating hours manually as in these steps or by using the sharing rules.

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. From Manage Sharing Setting, select **Operating Hours**.
3. In the Organization-Wide Defaults section, click **Edit**.
4. For the Operating Hours object, modify the default internal access as **Public Read/Write**.
5. Save your changes.