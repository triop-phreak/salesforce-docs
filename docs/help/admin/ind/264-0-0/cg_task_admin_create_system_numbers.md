---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a176c6f029fdae08f174871e934679d9132994c30b94574ae2f91751f74c100e
title: Create a System Number (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_system_numbers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_system_numbers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f173e5c76c7c8ea0730aa9cad9d71e3b49a893ff7cd55f1bd57e993269c87cb0
description: Number definitions automatically generate unique identifiers for business objects, such as new order entries or promotions.
products:
  - Consumer Goods
release: "264"
---
# Create a System Number (Enhanced Model)

Number definitions automatically generate unique identifiers for business objects, such as new order entries or promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78665e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e64 ">To create system numbers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **System Numbers**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78665e120">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78665e123">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e120 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e123 ">System-generated unique identifier of the number definition.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e120 ">Usage</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e123 ">
                  <p>Process for which the number definition is used. The options are:</p>
                  <ul>
                    <li>Cash Invoice</li>
                    <li>Credit Invoice</li>
                    <li>Non-Valuated Delivery Note</li>
                    <li>Valuated Delivery Note</li>
                    <li>Order Confirmation</li>
                    <li>Delivery Note</li>
                    <li>Invoice</li>
                    <li>Credit Note</li>
                    <li>Order Entry</li>
                    <li>Tour</li>
                    <li>Service</li>
                    <li>Fallback Number</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e120 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e123 ">Indicates whether the number definition is active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e120 ">Warning Limit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e123 ">Minimum limit of the number range.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e120 ">System Fallback Number</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e123 ">List of system numbers defined in the System Numbers Master.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e120 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e123 ">Sales org of a number definition.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e120 ">Owner</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78665e123 ">Owner of a system number.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.
    
    **Note**: A counter runs out of numbers when it reaches its Max Value or can't grow beyond its segment's configured length. If you set a System Fallback Number, the app switches to that definition automatically and keeps numbering. If you don't set a fallback, or the fallback also runs out of numbers, the app can't generate the number, and it writes the failure to the device log.