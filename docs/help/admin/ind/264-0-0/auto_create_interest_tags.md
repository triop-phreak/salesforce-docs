---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ce9fec715c86b7e49187b27922c85d03928b253aa556ff666accc9dcd65281a
title: Browse Tags and Add Tags for Vehicles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_interest_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_interest_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2b4adbdeebc01046ae20ed4b54757a219dda49b832603bae9c341a8a4d36cad
description: Use the Interest Tags component on a Vehicle page to browse categories and add tags to the records. Each interest tag can be assigned to up to three tag categories.
products:
  - Automotive
release: "264"
---
# Browse Tags and Add Tags for Vehicles

Use the Interest Tags component on a Vehicle page to browse categories and add tags to the records. Each interest tag can be assigned to up to three tag categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88643e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88643e63 ">To use Interest Tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88643e63 ">Automotive Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added the Interest Tags component to the Vehicle page layout assigned to you.

1. Create interest tag categories.
    1. From the App Launcher, find and select **Tag Categories**.
    2. Click **New**.
    3. Enter a category name.
    4. Enter a description.
    5. If you're creating a second-level or third-level tag category, select a Parent Category.
    6. For Level, enter 1, 2, or 3.
    7. Select an icon to visually represent the tag category.
    8. To activate the new category, select **Is Active**.
    9. Save your changes.
2. Create interest tags.
    1. From the App Launcher, find and select **Interest Tags**.
    2. Click **New**.
    3. Enter a tag name.
    4. Enter a description.
    5. Select a tag category.
    6. Save your changes.
3. Add tags to Vehicle records.
    1. From the App Launcher, find and select **Vehicles**.
    2. Select a Vehicle record.
    3. In the Interest Tags component, click **All Tag Categories**, and then select a tag category to filter by.
    4. Enter an interest tag name and press Enter to search.
    5. Select an interest tag to add.
4. Browse tags for a Vehicle record.
    1. From the App Launcher, find and select **Vehicles**.
    2. Select a Vehicle record.
    3. In the Interest Tags component on a record page, click **Browse Tags**.
    4. In the search bar, enter an interest tag or tag category name.
    5. Expand the Tag Categories side panel to view your tag category hierarchies.
    6. Select one or more interest tags and add them to the record.
    7. Save your changes.

![Interest Tags component on Vehicle.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_interest_tags_on_vehicle.png)