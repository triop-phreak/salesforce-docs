---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efeb74df0471e1b52236e19f18a94dd58d3c4563cd017bf2b2ff1a6deb00e1b7
title: Configure the Distribution Reorganization Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_configure_distribution_reorg.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_configure_distribution_reorg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d5bd8e1f5404f6885164865f62c1b17387dcbf8eaaf4114342c07990ffe329c
description: The distribution reorganization settings, together with sync rules, tracked objects, and named queries, determine the records that are shown in offline mobile devices. Typically, you create distribution reorganization settings for visits and orders.
products:
  - Consumer Goods
release: "264"
---
# Configure the Distribution Reorganization Settings

The distribution reorganization settings, together with sync rules, tracked objects, and named queries, determine the records that are shown in offline mobile devices. Typically, you create distribution reorganization settings for visits and orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107765e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107765e66 ">To configure Distribution Reorganization settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107765e66 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

To prevent lengthy synchronization times, we recommend setting values that sync only relevant historical data.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. For Distribution Reorganisation, click **Manage**.
3. Click **New**.
4. Enter the name of the visit setting as CallDistributionSetting.
5. For Distribution Relevant Count, specify the number of latest visit records to show in offline mobile devices.
6. For Distribution Relevant CutOff Date, specify the number of most recent days from which you want to include visit records in offline mobile devices.
    
    Records created before this date aren’t included.
7. Click **Save & New**.
8. Enter the name of the order setting as OrderDistributionSetting.
9. For Distribution Relevant Count, specify the number of latest order records to show in offline mobile devices.
10. For Distribution Relevant CutOff Date, specify the number of most recent days from which you want to include order records in offline mobile devices.
    
    Records created before this date aren’t included.
11. Save your changes.