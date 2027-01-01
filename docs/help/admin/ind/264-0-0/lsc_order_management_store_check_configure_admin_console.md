---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c5858105c4f47ae24adf9e78cbf0a6c087fe027332bf6f5182ebe8e44da6b83
title: Configure the Store Check Settings in the Admin Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_configure_admin_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_admin_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65ad06fc6b9fe7a51ada2bc2e0ee067aec05b087cf382177e16820bfbd1e1b22
description: Define how your field users capture, search, and view store check data, including photo uploads and product field sets. Also, configure geolocation settings, such as the maximum distance field reps must be from a store to start a visit.
products:
  - Life Sciences
release: "264"
---
# Configure the Store Check Settings in the Admin Console

Define how your field users capture, search, and view store check data, including photo uploads and product field sets. Also, configure geolocation settings, such as the maximum distance field reps must be from a store to start a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69068e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69068e66 ">To configure the Store Check settings in the Admin
              Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69068e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Admin Console**.
2. Select **Store Check**.
3. From **Apply Settings To**, specify whether these settings apply org-wide or only to users in a specific profile.
4. Configure General Settings.
    1. To help field reps attach existing photos to a store check, in addition to photos captured directly in the app at the time of the visit, select **Let users upload images from the gallery**.
    2. From Flow for Invoking Segmentation Job, select a flow if store assortment segmentation must run automatically based on custom logic.
    3. To help field reps locate a specific product after they save a store check, without scrolling through the full product list, select **Enable users to search products in the saved Store Check view**.
    4. To help users control how groups appear in the Store Check page, select **Enable users to collapse or expand groups in the saved Store Check view**.
    5. To help field reps narrow the saved product list by criteria, such as category or status, select **Enable users to apply filters in the saved Store Check view**.
    6. From Assortment Product Field Set, select the field set that determines which assortment product fields appear when field reps review products included through store assortment. iPad supports these fields: Assortment Product, Product2, and Assortment. However, nested lookups and custom lookup fields aren't supported.
    7. From Product Field Set, select the field set that determines which product fields appear in the Store Check product view.
5. Configure geolocation settings.
    1. To record the field rep's location at check-in, select **Capture geolocation when a visit starts**.
    2. In Maximum Allowed Distance (meters), enter the distance, in meters, a field rep's device can be from the store's location to start a visit.
6. Save your changes.