---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a098d9519dc88d4349a6502f46fb7888f38318b97413d08e2444bd75c15c0a3b
title: Add the Lightning Components for Rebates to Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_add_lightning_components_for_rebates_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_add_lightning_components_for_rebates_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44bf3d57fe76027bbf2562cad7652518f0f4f4efd7843ee661d9fa396e0423cc
description: After activating your screen flow, add the Program Rebate Types Panel to your record page to allow users to view and apply incentives.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add the Lightning Components for Rebates to Page Layouts

After activating your screen flow, add the Program Rebate Types Panel to your record page to allow users to view and apply incentives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

1. From the **App Launcher**, find and select your target object (e.g., **Sales Agreement**). Click a record name from the list view.
2. Click **Setup**, and select **Edit Page**.
3. Drag the **Program Rebate Types Panel** component to the desired section on the page.
4. In the component properties pane, configure the Flow settings:
    
    - **Flow**: Select the active screen flow you created (e.g., Add Rebates to Sales Agreement).
    - **Eligible Program Rebate Types Variable**: Select the collection variable from your flow (e.g., `SelectedRebateTypes`).
    - **Record Variable**: Select the single record variable from your flow (e.g., `CurrentRecord`).
5. Select the **Show eligible rebate types** and **Show applied rebate types** checkboxes to enable both tabs in the UI.
6. Optionally, drag the **Program Rebate Types Tab** component to a wider section of the page for an expanded view of applied benefits.
7. Click **Save** and then **Activate**.

#### See Also

- [Eligible and Applied Rebate Types on a Transactional Object](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5 "Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.")
- [Create a Screen Flow to Add Rebate Types to a Sales Agreement](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_design_screen_flow_to_add_rebate_types.htm&release=264.0.0&type=5 "Design a screen flow to automate the business process of adding eligible rebate types to a target record, such as a Sales Agreement. Account managers can select multiple rebate types from the Eligible tab of the Program Rebate Types panel and confirm the selections by adding the associated account to a rebate program. Using a flow ensures that reference records are created systematically, linking the transaction to the correct incentives.")
- [Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&type=5&language=en_US)