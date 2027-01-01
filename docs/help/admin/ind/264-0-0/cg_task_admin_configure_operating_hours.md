---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e20a7ece88750f9f81047ad3a51ee4edf9121129e5898ca8af2ea8957f056e1
title: Make Operating Hours Editable for Consumer Goods Cloud Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_configure_operating_hours.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_operating_hours.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 191adeb61d11720676ca66459863dbfb2f05ff7bf810ffc1dbba182f47e6b591
description: If you want field reps to update store operating hours so that they can plan store visits, set the Account_Operating_Hour_Enabled system setting to True.
products:
  - Consumer Goods
release: "264"
---
# Make Operating Hours Editable for Consumer Goods Cloud Offline Mobile App

If you want field reps to update store operating hours so that they can plan store visits, set the Account\_Operating\_Hour\_Enabled system setting to True.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38448e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38448e62 ">To update the Account_Operating_Hour_Enabled system setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38448e62 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Your users must have edit access to Operating Hours. To provide access to Operating Hours, see [Enable Sharing for Operating Hours](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_enable_sharing_operating_hours.htm&release=264.0.0&type=5 "To provide all users access to Operating Hours, update the default access levels for operating hours. By default, the access to operating hours objects is Private.").

To avoid overriding operating hours across linked accounts, we recommend that your users turn on operation hours only when they aren’t used across multiple accounts.

To view a list of supported time zones that you can configure in operating hours, see [Supported Time Zones](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_timezone.htm&type=5&language=en_US).

1. From Setup, find and select **Custom Settings**.
2. Click **System Setting**, and then click **Manage**.
3. For Account\_Operating\_Hour\_Enabled, click **Edit**.
4. Enter the value as True.
5. Save your changes.

#### See Also

- [Run an Apex Batch Process Manually](https://help.salesforce.com/s/articleView?id=ind.cg_task_manual_batch_process.htm&type=5&language=en_US)
- [Schedule an Apex Batch Process](https://help.salesforce.com/s/articleView?id=ind.cg_task_schedule_server_processes.htm&type=5&language=en_US)