---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6fecb5164385f601b5defbeb7a7d1ec2b09ada0ab5694e5138382de1a2b28ff
title: Use the Issue a Free Sample Template Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_ba_flow_free_sample.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_ba_flow_free_sample.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76e32fae4796a3bccbe98bf2680118985045fcfd9b4dd0d350b1ea5066dce2cf
description: Use this template flow to issue a free product sample to an eligible member by creating an order.
products:
  - Loyalty Management
release: "264"
---
# Use the Issue a Free Sample Template Flow

Use this template flow to issue a free product sample to an eligible member by creating an order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9069e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9069e66 ">To use the template flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9069e66 ">
              <p>Loyalty Management</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create on Order </p>
            </td>

          </tr>
        </tbody>
      </table>

When a new member benefit is created, this flow creates a draft order record associated with the member’s account. For example, when a loyalty program member upgrades from the Gold tier to the Platinum tier, they’re eligible for a free sample of an upcoming product. The flow creates a draft order with 0 price value and activates it.

1. To see the template flow, in Flow Builder, go to Issue Free Sample flow.
2. If necessary, update the flow, and click **Save As** to save it as a new flow.
3. Activate and use the flow.

After you create the flow, create a Benefit Action. Select the updated flow while executing the Benefit Action. As needed, update the other fields and input variables of the Benefit Action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note To add benefit actions to the Issue Free Sample flow, you need either the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled in your org.