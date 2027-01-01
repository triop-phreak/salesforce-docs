---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d510655f270a1c21d450a1eb330dcc9e9b1fc0546a347ed190e1be750a4de8ff
title: Use the Allocate Market Development Fund Template Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_ba_flow_mdf.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_ba_flow_mdf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90c216975510e5bb1a5cb88e94c5d14a74af727eda3b5717d43e847e24372988
description: Use this template flow to allocate a market development fund to a member.
products:
  - Loyalty Management
release: "264"
---
# Use the Allocate Market Development Fund Template Flow

Use this template flow to allocate a market development fund to a member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67024e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67024e66 ">To use the template flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67024e66 ">
              <p>Loyalty Management</p>
              <p>AND</p>
              <p>Create on Partner Fund Allocation </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create on Partner Marketing Budget</p>
            </td>

          </tr>
        </tbody>
      </table>

This flow allocates a market development fund to members to drive demand and provide incentives to channel partners. For example, when a member reaches the Gold tier, a partner fund allocation is created for the channel partner against the partner marketing budget. 

1. To see the template flow, in Flow Builder, go to Allocate Market Development Fund flow.
2. If necessary, update the flow, and click **Save As** to save it as a new flow.
3. Activate and use the flow.

After you create the flow, create a Benefit Action. Select the updated flow while executing the Benefit Action. As needed, update the other fields and input variables of the Benefit Action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note To add benefit actions to the Allocate Market Development Fund flow, you need either the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled in your org.