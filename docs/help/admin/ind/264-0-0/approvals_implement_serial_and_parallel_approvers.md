---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fffa0a68943882f70ce437bcfe8b6e9a730d932c0aeb40721fde24301a58ca75
title: Implement Serial and Parallel Approvers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_implement_serial_and_parallel_approvers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_implement_serial_and_parallel_approvers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c1327a656cc33ebc7a3c3792644532ea4d978ab2d72bb02f85484ac63d9c4d6
description: To implement serial and parallel approvers, you’ll need to set up an approval chain.
products:
  - Revenue Cloud
release: "264"
---
# Implement Serial and Parallel Approvers

To implement serial and parallel approvers, you’ll need to set up an approval chain.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">USER PERMISSIONS NEEDED</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To implement serial and approval approvals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Approval Designer</td>

          </tr>
        </tbody>
      </table>

The steps below assume you are already familiar with how to [create a flow.](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build.htm&language=en_US)

1. Open Flow Builder and create a new flow (either an Autolaunched Flow Approval Process or a Record-Triggered Flow Approval Process).
2. Add a Stage element to the flow and include approval steps for the approvers.
3. For each approval step, fill out the required fields, including the **Approval Chain Name**.
4. The Approval Chain Name should reflect the list of approvers for that step or stage in the process.