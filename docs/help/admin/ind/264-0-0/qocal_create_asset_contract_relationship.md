---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84dcc3d6279ebb9fb2f6ebc405da98abc823dc4f506d52fc8a3232a4a2e91b32
title: Create Asset Contract Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_asset_contract_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_asset_contract_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88406cdc76e6b2abddbacb15c72d64aad60244abab6aac1c2de959c2f1572854
description: Manually link assets to a contract to track which products-specific customer agreements govern. Creating these relationships helps you to review contract details or open related contracts directly from an asset record.
products:
  - Revenue Cloud
release: "264"
---
# Create Asset Contract Relationships

Manually link assets to a contract to track which products-specific customer agreements govern. Creating these relationships helps you to review contract details or open related contracts directly from an asset record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164786e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164786e69 ">To create an asset contract relationship:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164786e69 ">Sales Operations Rep permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164786e69 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164786e69 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Verify that the asset and the contract belong to the same account. Make sure that your Salesforce admin has added the Asset Contract Relationship component to your Asset and Contract page layouts.

If an order is linked to a contract with a Revenue Cloud application usage assignment, the system automatically creates asset contract relationships. This automation occurs when the Create or Update Asset from Order API or Order Product API runs. These automated records default the start and end dates to match the parent asset's lifecycle dates, though the relationship end date can’t exceed the contract's end date.

1. In the App Launcher, find and select Assets or Contracts.
2. Select an asset name or contract number.
3. On the Related tab, locate Asset Contract Relationships, and click **New**.
    - Starting from an asset defaults to the Asset field.
    - Starting from a contract defaults to the Contract field.
4. Search for and select the corresponding asset or contract.
5. Select a start date and time.
    - End Date and Time are optional.
    - If the parent asset has a lifecycle end date in the past, you can't set an asset contract relationship end date in the past.
6. Save your changes.

![New Asset Contract Relationship window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_create_asset_contract_relationship.png)

After linking your assets, use the Managed Assets Viewer on the contract record to perform lifecycle actions like amending, renewing, or canceling assets.

#### See Also

- [Add a Related List to an Object](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_related_list.htm&type=5&language=en_US)
- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US)