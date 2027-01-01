---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 500f6f68bee3e39e2a8d57ebffb7d2ac6efe289608dded9a3d77a35afda23bbb
title: Work Type Actions for Work Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_work_type_actions_for_work_estimation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_work_type_actions_for_work_estimation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec978d9e9462bd89211f9d32e6d0e520c6c72151999c6871df61fb1c7c8d2cd6
description: Add or edit products and Quote Line Items (QLIs) of a specific work type within a work source.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Work Type Actions for Work Estimation

Add or edit products and Quote Line Items (QLIs) of a specific work type within a work source.

## Input Fields

These are the parameters for the ‌Work Source and Work Type Configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quote ID (Mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the Quote ID for work source addition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enable Loader</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the component shows the spinner when fetching data.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">WorkSource ID (Mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the work type ID that's to be added or edited.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Work Type Action (Mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the addworktype or editworktype action on the work type for a work source.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Flow Launch Record ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID to indicate the origin of the LWC or the flow. Use this ID to get the work source and work type information if the flow is launched from a work order.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Valid Work Order Statuses</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the work order status such as New, Draft, or In Progress, separated by a comma without any space.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID to track the produced or consumed events through LMS.</td></tr></tbody></table>

## Output Fields

None

## Published LMS Events and Triggers

These are the events and their trigger condition for the ‌Work Source and Work Type Configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoast (Operation Type: graphql error, Operation Status: false)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers if an error occurs when fetching this data:</p><a name="aslm_work_type_actions_for_work_estimation__ul_pzt_sgn_q2c"><!-- --></a>
              <ul id="aslm_work_type_actions_for_work_estimation__ul_pzt_sgn_q2c">
                <li>Work type group member data for the work type group to filter the work types</li>

                <li>Work type details, such as name or required products</li>

                <li>Price Book entry for the price book ID and the required products for the work type</li>

                <li>QLIs under the work source and quote</li>

                <li>Child or sibling work orders for a particular work order from which the flow is
                  launched</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">modalnavigation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you select Cancel or Add in the navigation window
              pop-up.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">worktypeoperation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you save the work type operation.</td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

None