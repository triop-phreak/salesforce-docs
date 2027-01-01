---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd02682a5e8fc4e896533295a077cb5a76c17810c39f128784ad8a4ef0cf117e
title: Create Inventory Locations for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_locations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_locations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01a40138a704c5a94f431630a43b2356197d578531ed2593aa388a0ab58e8688
description: Locations are places, like warehouses, customer sites, or work vehicles, where inventory is stored for a field service operation. Create locations so you can track the items stored there and restock when necessary.
products:
  - Field Service
release: "264"
---
# Create Inventory Locations for Field Service

Locations are places, like warehouses, customer sites, or work vehicles, where inventory is stored for a field service operation. Create locations so you can track the items stored there and restock when necessary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120110e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">To create locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">Create on locations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">To view associated locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">Read on accounts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">To create, update, or delete associated locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">Edit on accounts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">To view addresses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">Read on locations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">To create, update, or delete addresses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120110e72 ">Edit on locations</td>

          </tr>
        </tbody>
      </table>

1. From the Locations tab, click **New**.
2. Enter a location name.
3. Select a location type:
    - **Warehouse** (default)
    - **Site**
    - **Van**
    - **Plant**
4. If inventory is stored at the location, select **Inventory Location**. This allows you to you associate the location with items in your inventory, known as product items.
5. If the location can be moved, like a van or tool box, select **Mobile Location**.
6. Complete the other [fields](https://help.salesforce.com/s/articleView?id=service.fs_locations_fields.htm&release=264.0.0&type=5 "Locations, addresses, and associated locations have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.") as appropriate.
7. Click **Save**.
8. In the Addresses related list, create addresses for the location. The available types of addresses are Mailing, Shipping, Billing, and Home.
9. In the Files related list, attach files like blueprints, photographs, or registration information.
10. In the Service Territory Locations related list, create records to indicate which service territories the location belongs to. Service territory locations are warehouses, customer sites, or vehicles that are located or operate in the service territory.

#### See Also

- [Location Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_locations_fields.htm&release=264.0.0&type=5 "Locations, addresses, and associated locations have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")