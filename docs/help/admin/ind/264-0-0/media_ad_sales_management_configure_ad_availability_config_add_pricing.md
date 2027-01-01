---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d66cfb42edf8f0221d4314eeabc1a08f35917d9ac012c432ddbd9451c88b88b
title: Create Ad Availability View Configuration Record for Pricing Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_availability_config_add_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_add_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d978607e459a26b075c4d8f5a754c9f2857f130b82e797bf4b48e104487767
description: "Advertising Sales Management supports two ad product pricing models by default: CPM and CPC. To ensure that media planners and sales reps can select between the two pricing models for the ad placements in their media plans, admins must add a Ad Availability View Configuration record for the two pricing models."
products:
  - Media
release: "264"
---
# Create Ad Availability View Configuration Record for Pricing Model

Advertising Sales Management supports two ad product pricing models by default: CPM and CPC. To ensure that media planners and sales reps can select between the two pricing models for the ad placements in their media plans, admins must add a Ad Availability View Configuration record for the two pricing models.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36489e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36489e62 ">To create ad availability view configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36489e62 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

After an admin adds the Ad Availability View Configuration record for the pricing models, media planners and sales reps can view and select an ad placement's pricing model from the Line Item Details tab of the Line Item Configuration panel for the ad placement.

1. From the App Launcher, search and select **Ad Availability View Configuration**.
2. Click **New** and enter these values:
    - Name: Enter a name that uniquely identifies the pricing model record.
    - Configuration Key: RateType
    - Configuration Value: `{"labelConfig":[{"value":"CPM","uomLabel":"Per 1000 Impressions","quantityLabel":"Impression"},{"value":"CPC","uomLabel":"Per Click","quantityLabel":"Click"}]}`
    - Active: **Selected**
3. Save your changes.