---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54049b39ddd14bc824c9746507e4d672ab4ad38bb86751dfa5e2e8fc398b7c55
title: Developer Resources for Vouchers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_vouchers_dev.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_vouchers_dev.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1471fb044e0c59b3308d2da764805d85f4cbe5def58bd6576b924bd998c36655
description: Developers can manage and integrate vouchers with external systems such as point of sales (POS) and order management systems. Learn about the API resources that are available to developers to manage vouchers across their lifecycle.
products:
  - Loyalty Management
release: "264"
---
# Developer Resources for Vouchers

Developers can manage and integrate vouchers with external systems such as point of sales (POS) and order management systems. Learn about the API resources that are available to developers to manage vouchers across their lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10378e72">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10378e75">Resource</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e72 ">Create voucher definitions by using sObject APIs</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e75 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_voucherdefinition.htm" target="_blank">VoucherDefinition</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e72 ">Issue vouchers by using sObject APIs</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e75 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_voucher.htm" target="_blank">Voucher</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e72 ">Issue vouchers by using an invocable action</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e75 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/loyalty_actions_issue_voucher.htm" target="_blank">Issue Voucher action</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e72 ">Use business API to run processes that are created with the Issue Voucher
              process template</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e75 ">
              <ul>
                <li>
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_process_name.htm" target="_blank">Loyalty Program Process</a>
                </li>

                <li>
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_issue_voucher.htm" target="_blank">Issue a Voucher</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e72 ">Issue more than 200 vouchers in a single request using Apex</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e75 "><a href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Invocable.htm" target="_blank">Invocable Namespace</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e72 ">Reserve or redeem vouchers by using business API</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e75 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_redeem_voucher.htm" target="_blank">Redeem vouchers</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e72 ">Use business API to run processes that are created with the Cancel Voucher
              process template</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d10378e75 ">
              <ul>
                <li>
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_process_name.htm" target="_blank">Loyalty Program Process</a>
                </li>

                <li>
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_cancel_voucher.htm" target="_blank">Cancel a Voucher</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>