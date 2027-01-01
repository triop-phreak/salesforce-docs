---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 417920f147216f622f83bd12da7d26b9adb5fd3fc72e79419fd3a7d0fabfd0bf
title: Create Categories and Interest Tags for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_set_up_interest_tags_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_set_up_interest_tags_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85ccd02d11141a1e9dec027ce9fa3eb9760260c5ec997d10431ab47a364b879a
description: To create an interest tag dictionary for Automotive Cloud, create categories and subcategories, then create tags within those categories.
products:
  - Automotive
release: "264"
---
# Create Categories and Interest Tags for Automotive Cloud

To create an interest tag dictionary for Automotive Cloud, create categories and subcategories, then create tags within those categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144701e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144701e63 ">To customize interest tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144701e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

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
        
        ![Create an interest tag category.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_tag_category.png)
2. Create interest tags.
    1. From the App Launcher, find and select **Interest Tags**.
    2. Click **New**.
    3. Enter a tag name.
    4. Enter a description.
    5. Select a tag category.
    6. Save your changes.
        
        ![Assign interest tags to categories.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_interest_tag.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

This sample hierarchy shows a category with two subcategories and their corresponding interest tags.

- Tag category: Car Feature Preferences
    - Tag category: Car Color Preferences
        - Interest tag: Red
        - Interest tag: Black
    - Tag category: Car Transmission System Preferences
        - Interest tag: Automatic
        - Interest tag: Manual