---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed47908dc5d3886449ba67bd43d4299d840e9a979f3418d98cd0ae8f3be07565
title: Configure Batch Sizes for Scheduled Processes (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_configure_batch_size_apex_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_batch_size_apex_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa82336ab86dfe6528a2ff8e7c194cd2f7a58d1e911de245a4fbc3f458f899e1
description: For improved performance, you can limit the batch size of the Apex batch process.
products:
  - Consumer Goods
release: "264"
---
# Configure Batch Sizes for Scheduled Processes (Enhanced Model)

For improved performance, you can limit the batch size of the Apex batch process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82331e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82331e64 ">To configure the batch size:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82331e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Next to the Batch Process Configuration setting, click **Manage**.
3. On the Custom Settings, Batch Process Configuration Edit page, click **New**.
4. Enter the name of the batch process configuration record as given in the Batch Process Configuration Name column in Schedule an Apex Batch Process.
5. Enter the size of the batch.
6. Save your changes.

#### See Also

- [Schedule an Apex Batch Process](https://help.salesforce.com/s/articleView?id=ind.cg_task_schedule_server_processes.htm&type=5&language=en_US)