---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 388c8ec5e0afb550b3cd29edf7b3825aac3a18ab880315e3df71e5e22c498580
title: Configure Org-Wide Settings for Sample Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_configure_org_wide_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_configure_org_wide_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 856d848015acf58677359db17635b441224c47f23826479a60779d629eb740d7
description: Configure the admin console settings that apply universally in your Salesforce org.
products:
  - Life Sciences
release: "264"
---
# Configure Org-Wide Settings for Sample Inventory Management

Configure the admin console settings that apply universally in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169514e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169514e66 ">To configure admin console settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169514e66 ">Life Sciences Commercial Admin permission set </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select the Sample Inventory Management tile.
3. In the left navigation pane, select **Org-Wide Settings**.
4. Configure the settings that apply across the org.
    1. Select the location type that represents the user’s inventory location.
    2. Choose whether you want to show only active batch assignments.
        
        If this setting is selected, only active batch assignments are considered for all sample inventory processes, such as in inventory counts, transfers, returns, and disbursements.
    3. Select a validation type for restricting or allowing inventory operations and count assessments when records aren’t synced.
5. Configure the inventory operation settings.
    1. Select the status that indicates that an Inventory Operation record is final.
    2. Select the status that represents that the product sample is returned to the sender.
    3. Select the status that indicates that a Transfer In record is a duplicate record.
6. Select the inventory count assessment validation type for inventory disbursed during the visits that are still in Planned state and have signatures captured.
7. Configure the product request settings.
    1. Select the final product request status.
    2. To control the quantity requested, select **Require approval for product requests that exceed the territory’s remaining quantity** and **Show a warning when a product request crosses maximum and minimum limits**.
    3. Add statuses to indicate that a product request requires approval.
        
        When you define a status in the Product Request Approval Required Status field, Sample Inventory Management applies the defined minimum and maximum limits and checks the remaining territory allocation.
8. Activate the required trigger handler.
    1. From the Admin Console, select the **Trigger Handler Administration** tile.
    2. Find the ProductDisbursementInventoryOpCreation trigger handler by using the Object API Name list or Search field.
    3. Turn on the trigger handler.
9. Save your changes.