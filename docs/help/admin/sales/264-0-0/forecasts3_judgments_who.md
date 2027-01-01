---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9373a8fdf414383a6465ccd2ce7034e2358703218635d5feb466f8a324f70a55
title: Who Can Apply Manager Judgments in Pipeline Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_judgments_who.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_who.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3479df1629b40728e6e21ae38c584a26fb2602ae8329c65db908abc129144fd0
description: Forecast judgments at the opportunity level provide an assessment about the opportunities that the forecast owner feels confident to close during the forecast period. Your system settings and your place in the forecast hierarchy determines if you can view and make judgments.
products:
  - Sales Cloud
release: "264"
---
# Who Can Apply Manager Judgments in Pipeline Forecasts

Forecast judgments at the opportunity level provide an assessment about the opportunities that the forecast owner feels confident to close during the forecast period. Your system settings and your place in the forecast hierarchy determines if you can view and make judgments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

## Role-Based Forecasts

Review who can view your forecast and who can view and apply judgments to opportunities in your forecast. The details in this table apply to role-based forecasts only.

  
| User | Can they view your forecasts? | Can they view and apply judgment to opportunities in your forecast |
| --- | --- | --- |
| Your manager’s manager | Yes | View only |
| Your manager | Yes | Yes |
| You | Yes | No |
| Your subordinate in the role-based hierarchy | No | No |
| The subordinate of your subordinate in the role-based hierarchy | No | No |
| Anyone you shared your forecasts with | Yes | Yes, if you selected **View and Edit** as the access level when you shared the forecast. If you granted view-only access, then the shared user can only view judgments. |

Review whose forecasts you can view and whose forecasts you can view and apply judgments to. The details in this table apply to role-based forecasts only.

  
| User | Can you view role-based forecasts? | Can you view and apply judgment in the forecast? |
| --- | --- | --- |
| Your manager’s manager | No | No |
| Your manager | No | No |
| You | Yes | No |
| Your subordinate in the role-based hierarchy | Yes. However, if you select a direct subordinate’s forecast, you see the same view as the subordinate, so your judgments aren’t visible. | Yes |
| The subordinate of your subordinate in the role-based hierarchy | Yes. You see the same view that the subordinate sees. | View only |
| Anyone who has shared their forecasts with you | Yes. You see the same view that the sharer sees. | Yes, if they selected **View and Edit** as the access level when they shared the forecast. If they granted view-only access, then you can only view judgments. |

## Territory Forecasts

Review who can view your territory forecast and who can view and apply judgments to opportunities in your territory. The details in this table apply for territory forecasts only.

  
| User | Can they view the territory’s forecasts? | Can they view and apply judgment in the territory’s forecast? |
| --- | --- | --- |
| Parent Territory’s forecast manager | Yes | Yes |
| Another territory’s forecast manager | Yes, if the territory is above the territory in the hierarchy. | View only if the user is the forecast manager and the territory is above your territory in the hierarchy. |
| Anyone you shared your forecasts with | Yes, the user sees the same view that the sharer sees. | Yes, if you selected **View and Edit** as the access level when you shared the forecast and the shared user is a forecast manager. If you granted view-only access, then the shared user can only view judgments |

Review whose forecasts you can view and whose forecasts you view and apply judgments to. The details in this table apply to territory forecasts only.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9279e371">Are you assigned as the territory’s forecast manager?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9279e374">Can you view the territory’s forecasts?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9279e377">Can you view and apply judgment to opportunities in the territory’s forecast? </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Are you assigned as the territory’s forecast manager?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e371 ">Yes</td>

            <td data-label="Can you view the territory’s forecasts?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e374 ">Yes</td>

            <td data-label="Can you view and apply judgment to opportunities in the territory’s forecast?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e377 ">Yes, if the opportunity owner is part of the immediate child territory.</td>

          </tr>
          <tr class="">
            <td data-label="Are you assigned as the territory’s forecast manager?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e371 ">No, but I’m assigned as another territory’s forecast manager.</td>

            <td data-label="Can you view the territory’s forecasts?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e374 ">Yes, if the territory you’re assigned to as forecast manager is above this territory
              in the hierarchy.</td>

            <td data-label="Can you view and apply judgment to opportunities in the territory’s forecast?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e377 ">Yes, if the assigned territory is the parent territory</td>

          </tr>
          <tr class="">
            <td data-label="Are you assigned as the territory’s forecast manager?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e371 ">No, I’m not assigned as forecast manager for any territory.</td>

            <td data-label="Can you view the territory’s forecasts?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e374 ">
              <p>Only if:</p>
              <ul>
                <li>The territory has no forecast manager assigned.</li>
                <li>You’re assigned to the territory.</li>
              </ul>
            </td>

            <td data-label="Can you view and apply judgment to opportunities in the territory’s forecast?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e377 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Are you assigned as the territory’s forecast manager?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e371 ">Shared forecast&nbsp;from another Territory forecast manager </td>

            <td data-label="Can you view the territory’s forecasts?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e374 ">Yes, the user sees the same view that the sharer sees.</td>

            <td data-label="Can you view and apply judgment to opportunities in the territory’s forecast?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9279e377 ">Yes, if the user selected <strong class="uicontrol">View and Edit</strong> as the access level
              when they shared the forecast, and the shared user is a forecast manager. If they granted
              view-only access, then the shared user can only view judgments.</td>

          </tr>
        </tbody>
      </table>