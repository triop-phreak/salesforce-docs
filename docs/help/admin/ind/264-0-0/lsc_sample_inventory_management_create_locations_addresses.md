---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 706e0ee417146578f3dd8a6d45048628c6868aa9b1c2984cce399f933ab4ab04
title: Add an Inventory Location and Address for Sample Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_create_locations_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_locations_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ede9ea376c07e1524710141322cb6d85e96ce355af966ee5e1038fbc489fb4f
description: In Sample Inventory Management, the Location record represents the inventory that’s currently in a sales rep’s possession, rather than a physical location. Each sales rep is assigned a particular location to help you trace inventory. Create locations and add addresses for the storage of sample inventory.
products:
  - Life Sciences
release: "264"
---
# Add an Inventory Location and Address for Sample Inventory Management

In Sample Inventory Management, the Location record represents the inventory that’s currently in a sales rep’s possession, rather than a physical location. Each sales rep is assigned a particular location to help you trace inventory. Create locations and add addresses for the storage of sample inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240474e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240474e68 ">To create locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240474e68 ">Life Sciences Commercial Admin permission set </td>

          </tr>
        </tbody>
      </table>

Before adding locations, make sure that the Location's page layout contains the Primary User field and the Inventory Location field.

The addresses that you add here are the addresses that sales reps can select in the Destination Address field of a Transfer In or Transfer Out inventory operation. For Transfer Out operations, reps select from the addresses on the destination location. For Transfer In operations, reps select from the addresses associated with their own user. Your admin must define addresses for every sales rep and for every location that samples are shipped to or received at. Otherwise, the Destination Address dropdown is empty.

1. From the App Launcher, find and select **Locations**.
2. Click **New**, and enter these details.
    1. For the primary user, select the sales rep who is assigned the inventory for the location.
    2. Select a location type.
        
        Select the custom picklist value that indicates that the location type represents a sales rep’s inventory.
    3. Select **Inventory Location**.
        
        If you set the location as an inventory-related location for a sales rep, you must set the location type as a User Inventory Location Type in the admin console settings. See [Configure Org-Wide Settings for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the admin console settings that apply universally in your Salesforce org.").
    4. Save your changes.
3. On the Related tab, under Addresses, click **New**.
    1. Select a location type.
    2. Enter an address for the inventory and a postal code.
    3. Save your changes.

#### See Also

- [Manage Sample Inventory](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_manage_samples.htm&release=264.0.0&type=5 "Sample Inventory Management provides a unified view of transactions, shipments, inventory counts, and assigned batches. Stay on top of items that require urgent attention, such as pending acknowledgments of transferred samples. Track inventory operations in a timeline, create product requests, and submit your inventory counts all on one screen.")