---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 083f424a0ad841a0b884bfeb55c43fdc908c46b89902e6b70947c5d610865f38
title: Create a Contract and Application Usage Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_contract_revenue_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_contract_revenue_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57dd4ea12fddd73b7fe5e3f18e6fe348a7df22581f7b969b2025d4688f03ce20
description: Set up a contract to centralize the management of your customers' assets and establish negotiated pricing by assigning a Revenue Cloud lifecycle usage tag.
products:
  - Revenue Cloud
release: "264"
---
# Create a Contract and Application Usage Assignment

Set up a contract to centralize the management of your customers' assets and establish negotiated pricing by assigning a Revenue Cloud lifecycle usage tag.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101484e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101484e74 ">To create contracts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101484e74 ">CreateContract API permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, establish the base contract details—such as the account name and start date—to streamline the record creation process.

1. From the App Launcher, find and select **Contracts**.
2. Click **New** and enter the contract details—including account name, start date, and status.
3. Save your work.
4. Go to the Related tab.
5. In the Application Usage Assignments section, click **New**.
6. Enter RevenueLifecycleManagement for the Application Usage Type.
7. Save your changes.
8. Select the Details tab, edit the Status field, and select **Activated**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Revenue Lifecycle Management (RLM) application usage assignment (AUA) is the only type supported for Revenue Cloud contracts. Operations including amendments, renewals, cancellations, transfers, and swapping of assets require the RLM AUA to use contracts.

After activating your contract, you can link specific products by creating asset contract relationships or begin negotiating rates by managing contract prices and discounts.

- [Create asset contract relationships](https://help.salesforce.com/s/articleView?id=ind.qocal_create_asset_contract_relationship.htm&release=264.0.0&type=5 "Manually link assets to a contract to track which products-specific customer agreements govern. Creating these relationships helps you to review contract details or open related contracts directly from an asset record.")
- [Manage contract prices and discounts](https://help.salesforce.com/s/articleView?id=ind.qocal_create_contract_prices_or_discounts_manually.htm&release=264.0.0&type=5 "Sales reps manually specify contract prices or discounts when they create a contract. When you create contract item prices and price adjustment schedules, the system applies the negotiated pricing and discounts to future business transactions.")