---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0981f20c5e71ecf2a72dceb1f9ff7d5c2ec5ccc8f23b543bf46a80feece2102e
title: Configure Header-Level Action Buttons in Sales Transaction Line Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_configure_placement_of_action_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_configure_placement_of_action_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 666a3f93b63a5c80393756fcbd1b7c1424e89e8dbd2caa201dfea5f305465e67
description: To provide an intuitive experience for sales reps, you can customize the placement and sequence of action buttons in Sales Transaction Line Editor (STLE). Choose which actions appear as standalone buttons, button groups, or menu items in a dropdown list.
products:
  - Revenue Cloud
release: "264"
---
# Configure Header-Level Action Buttons in Sales Transaction Line Editor

To provide an intuitive experience for sales reps, you can customize the placement and sequence of action buttons in Sales Transaction Line Editor (STLE). Choose which actions appear as standalone buttons, button groups, or menu items in a dropdown list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46572e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46572e71 ">To customize the Transaction Line Editor or Sales Transaction Line Editor:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46572e71 ">
              <ul>
                <li>Customize Application</li>

                <li>Manage <span>Revenue Cloud</span> system permission</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46572e71 ">To view Transaction Line Editor or Sales Transaction Line Editor on the Orders
              page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46572e71 ">
              <ul>
                <li>Field-level security to these OrderItem fields:<ul>
                    <li>ValidationResult (Read-only)</li>

                    <li>PriceWaterfallIdentifier (Read-only)</li>

                    <li>ParentOrderItemId (Read-only)</li>

                    <li>OrderActionId (Read-only)</li>

                  </ul>

                </li>

                <li>Field-level security to these OrderItemRelationship fields.<ul>
                    <li>AssociatedOrderItemPricing (Read-only)</li>

                    <li>AssociatedQuantScaleMethod (Read-only)</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Complete these prerequisites before you configure action buttons.

- Turn on Enable Groups on the Revenue Settings page to include group-specific actions.
- Turn on Header Adjustments on the Revenue Settings page to include QuoteAdjustment or OrderAdjustment actions.
- Identify the exact, case-sensitive API names for the actions you want to appear.

1. In Lightning App Builder, open the quote or order record page and select **Edit**.
2. Select the STLE component.
3. In the Action Buttons field, enter the API names of the actions.
    - To show a single button, enter the action name on its own line. For example, enter `AddGroup`.
    - To separate multiple buttons with a divider line, enter the API names on the same line separated by a comma. For example, enter `AddGroup, and Ungroup`.
    - To nest actions as menu items under a main action button, place the secondary actions in parentheses. For example, enter `MoveSelectedLines, (AddGroup), (Ungroup)`.
    - To create a standalone dropdown menu for multiple actions, enter the names in parentheses. For example, enter `(AddGroup, ExpandAllGroups, CollapseAllGroups, Ungroup)`.
4. Save your changes.
5. Go to the quote or order record page to verify the button sequence and layout.

In Winter ’27, the STLE supports the built-in header-level actions that admins have been able to configure via the Lightning App Builder.

Set how many header-level actions are visible at run time and add button groups to organize actions specifically for your sales team. You can create up to 10 button groups, with each group having up to 10 actions. You can distribute up to 10 visible action slots across all groups. Within a group, drag actions to reorder them. The action picker lists only your available actions, so every action that you configure is available at run time.

If you don't specify which actions appear or how they're arranged, the editor shows the default actions divided into four groups. The first three groups contain a single action: QuoteAdjustment, AddAssets, and ImportQuoteLineItems. The last group contains the remaining actions, with only four visible.

Use these supported API names.

Supported Actions    
| Action api name | description | display label | api name |
| --- | --- | --- | --- |
| AddAssets | Add assets to the editor. | Add Assets | AddAssets |
| AddGroup | Create a group of line items. | Add Group | AddGroup |
| Ungroup | Remove grouping from selected lines. | Ungroup | Ungroup |
| MoveSelectedLines | Reorganize selected lines within the editor. | Move Selected Lines | MoveSelectedLines |
| RepriceAll | Recalculate prices for all lines. | Reprice All | RepriceAll |
| BulkDelete | Delete multiple selected lines simultaneously. | Bulk Delete | BulkDelete |
| EstimateTaxes | Calculate tax estimates for the transaction. | Estimate Taxes | EstimateTaxes |
| ImportQuoteLineItems | Upload line items from an external source. | Import Lines | ImportQuoteLineItems |
| CreateRampSchedule | Create a ramp schedule. | Create Ramp Schedule | CreateRampSchedule |
| ManageHeaderAdjustment | Manage header changes. | Manage Header Adjustment | HeaderAdjustment |

- **[Action Button Group Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_action_button_group_important_considerations.htm&release=264.0.0&type=5)**  
    Learn how action button groups behave in the Transaction Line Editor (TLE) and Sales Transaction Line Editor (STLE) to design an efficient experience for your sales team.