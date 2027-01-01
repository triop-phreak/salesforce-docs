---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e758a47aaefbf8a3d62800cf0a5c1bca7441fbfac4d849bc0d12dd50794d4c0
title: Configure Visit Preview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_calendar_configure_visit_preview_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_calendar_configure_visit_preview_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ac9acecb45c7006d07e918be86fd4c6cfab11714201a19ffaad7a21b53b4577
description: Configure the visit preview to let your users view key visit details directly on the calendar grid by tapping a visit, without opening the visit record.
products:
  - Life Sciences
release: "264"
---
# Configure Visit Preview

Configure the visit preview to let your users view key visit details directly on the calendar grid by tapping a visit, without opening the visit record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d90621e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90621e68 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90621e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

The visit preview screen supports the display of these sections.

- Attendees
- Samples
- Product Details
- Items
- Pre-Visit Objectives
- Next Visit Objectives

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The visit preview displays the Invited By field for all visitors added to the visit.

As a prerequisite, ensure that the **Skip visit preview screen on planner** setting is deselected in Visit settings. For more information, see [Configure Visit Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_settings.htm&language=en_US).

## Add Attendees and Samples to the Visit Preview Layout

1. From Setup, find and select **Object Manager**.
2. Select **Visit**, and then select Page Layouts.
3. Add these related lists to the Visit page layout.
    1. Child Visits
    2. Product Disbursements
4. Save your changes.

## Add Product Details and Items to the Visit Preview Layout

1. From Setup, find and select **Object Manager**.
2. Select **Provider Visit**, and then select Page Layouts.
3. Add these related lists to the Provider Visit page layout.
    1. Provider Visit Product Detailings
    2. Provider Visit Marketing Items
4. Save your changes.

## Add Objectives to the Visit Preview Layout

1. From Setup, find and select **Object Manager**.
2. Select **Provider Visit**, and then select Page Layouts.
3. Add these fields to the Provider Visit page layout.
    1. Pre-Provider Visit Notes
    2. Next Visit Objective or Next Visit Objective Type
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The display order of the sections in the visit preview is fixed. Rearranging related lists or fields on the page layout will not change the preview's display order.

After you complete these changes, [generate metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US). This step is important because it makes sure that the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.