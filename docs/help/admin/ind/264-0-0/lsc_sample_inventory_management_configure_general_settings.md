---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d479f3734c7eb8b9bb790a20b33cb7043dba9ee6a4c98a32f7506be0d59bf95
title: Configure Profile Settings for Sample Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_configure_general_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_configure_general_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc83164808d2b3c2cd02c8970ba4f664643c530e65b405b1eaff00cde4445abe
description: Configure the sample inventory settings. You can apply the settings to a specific profile or the entire org.
products:
  - Life Sciences
release: "264"
---
# Configure Profile Settings for Sample Inventory Management

Configure the sample inventory settings. You can apply the settings to a specific profile or the entire org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108311e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108311e68 ">To configure admin console settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108311e68 ">Life Sciences Commercial Admin permission set </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select the Sample Inventory Management tile.
3. In the left navigation pane, select **General Settings**.
4. Choose whether to apply the settings to the org or a specific profile.
5. Select the statuses that indicate that an inventory count assessment and its related records are locked.
6. Select the columns that you want to show in inventory count assessments.
    1. To display the Quantity Received, Quantity Released, and Total System Count columns, select **Show system-calculated quantities in Inventory Count Assessments**.
    2. To hide the history of Adjustments, Transfer In, Transfer Out, and Return type operations while performing count assessments, select **Hide inventory operations history**.
    3. To display the system-calculated Opening Count column for all count assessments, select **Show opening count**.
    4. To display only the inventory counts and operations assigned to the user in the inventory count assessment window, select **Show only assigned assessment and operation records**.
7. Configure the product request settings.
    1. Select the statuses that indicate that a product request and the related product request line item are locked.
    2. Choose whether to show the remaining allocation for a territory.
8. Select the statuses that indicate that Inventory Operations records and Product Transfer records are locked.
9. Save your changes.