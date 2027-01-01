---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 413d8c712561645106ee29c826a6d4c99326b92355640788e480122bc6c4b288
title: Create Interest Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_interest_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_interest_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7468ee66d03fff38cc6ef75bfa8665e74dadcdcc7698a1ddf5281ef75f8b823e
description: To relate interest tags to notes, create tag categories, and then create interest tags in those categories.
products:
  - Public Sector
release: "264"
---
# Create Interest Tags

To relate interest tags to notes, create tag categories, and then create interest tags in those categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43201e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43201e60 ">To create and edit interest tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43201e60 ">Interaction Summary</td>

          </tr>
        </tbody>
      </table>

You can also create and assign interest tags while you create an interaction note, or from the Interaction Summary tab, by clicking ![Interest Tags Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/fsc_admin_interaction_summaries_interest_tag_icon.png) for an interaction summary record.

1. Create interest tag categories.
    1. From the App Launcher, find and select **Tag Categories**.
    2. Click **New**.
    3. Enter a category name. For example, enter Confidentiality.
    4. Enter a description.
    5. If you're creating a second-level or third-level tag category, select a parent category.
    6. For Level, enter 1, 2, or 3.
    7. Select an icon to represent the tag category.
    8. To activate the new category, select **Is Active**.
    9. Save your changes.
    10. Repeat these steps to create additional tag categories.
2. Create interest tags.
    1. From the App Launcher, find and select **Interest Tags**.
    2. Click **New**.
    3. Enter a tag name. For example, enter Internal.
    4. Enter a description.
    5. Select a tag category.
    6. Save your changes.

#### See Also

- [Create Tag Categories](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_tag_categories.htm&type=5&language=en_US)
- [Create Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_interest_tags.htm&type=5&language=en_US)