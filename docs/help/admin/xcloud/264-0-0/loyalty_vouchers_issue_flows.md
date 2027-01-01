---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09432b16025485608eed34a843ad18cd12dcd6d067a6131c782960c15ea2bf50
title: Issue Vouchers for Eligible Customer and Member Activities with Flow Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_vouchers_issue_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_vouchers_issue_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d66dee96e104db0f7b00b6b0f44bb15afd649fcc2b262343f5336d6218c9c0b6
description: Your company can issue vouchers to contacts, person accounts, and loyalty program members as part of automated business flows that the admin has already set up for your company. For example, the Issue Voucher action can be added to a flow that processes customer orders or to a flow that creates transaction journals for activities completed by loyalty program members. The flows can be configured to verify whether customers or members are eligible for a voucher and then use the Issue Voucher action to issue the voucher that’s relevant to them.
products:
  - Loyalty Management
release: "264"
---
# Issue Vouchers for Eligible Customer and Member Activities with Flow Builder

Your company can issue vouchers to contacts, person accounts, and loyalty program members as part of automated business flows that the admin has already set up for your company. For example, the Issue Voucher action can be added to a flow that processes customer orders or to a flow that creates transaction journals for activities completed by loyalty program members. The flows can be configured to verify whether customers or members are eligible for a voucher and then use the Issue Voucher action to issue the voucher that’s relevant to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Common Business Requirements Supported by the Action

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22893e77">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22893e80">Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22893e83">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e77 ">Vouchers are issued only to individual customers who have placed an order above
              US $100</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e80 ">
              <p>In the flow that processes orders, verify whether orders are worth US $100 and
                then use the Issue Voucher action to issue vouchers to the contacts who the orders
                belong to.</p>
              <p style="margin-bottom:0;">In orgs where person account is enabled, use the Issue Voucher action
                to issue vouchers to the contacts associated with the person account.</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e83 ">The issued voucher is associated with the contact.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e77 ">Vouchers are issued only to loyalty program members who have completed a
              purchase activity that's eligible for a voucher</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e80 ">In the flow that creates transaction journals for member purchases, verify that
              the transaction journals are eligible for a voucher and then use the Issue Voucher
              action to issue vouchers to the loyalty program members who the transaction journals
              belong to.</td>

            <td data-label="Result" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d22893e83 ">The issued voucher is associated with the loyalty program member
              and the transaction journal.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e77 ">Vouchers are issued to loyalty program members who have completed a
              non-purchase activity eligible for a voucher</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e80 ">In the flow that creates transaction journals for non-purchase member
              activities, verify that the transaction journals are eligible for a voucher and then
              use the Issue Voucher action to issue vouchers to the loyalty program members who
              the transaction journals belong to.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e77 ">Vouchers are issued to loyalty program members for an activity that’s eligible
              for a voucher as part of a promotion</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e80 ">In the flow that applies promotions for transaction journals, verify that the
              transaction journal is eligible for the promotion's voucher and use the Issue
              Voucher action to issue vouchers to the loyalty program members who the transaction
              journals belong to.</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e83 ">The issued voucher is associated with the loyalty program member, the
              promotion, and the transaction journal.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e77 ">Vouchers are issued to loyalty program members as part of a benefit</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e80 ">In the flow that assigns the benefit to members, assign the benefit to members
              and then issue the benefit's applicable voucher to the members.</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d22893e83 ">The issued voucher is associated with the loyalty program member and the
              benefit.</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip If your automated business processes must issue more than 200 vouchers in a single request, use the [Invocable Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Invocable.htm) from Apex.

## Customizations Available in the Issue Voucher Action

Here's how you can use the capabilities of the Flow Builder in the Issue Voucher action:

- Use a resource to calculate the discount offered by the voucher.
- Use a resource to decide the period for which issued vouchers are valid.
- Generate the voucher code in an external system and use it in the action.
- Store the ID of the issued voucher as a resource and use in a subsequent action or condition.