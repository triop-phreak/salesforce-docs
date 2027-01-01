---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 255565663be40dbd013404159dc9704118ea80fb0b923b4907e04b1f6179e083
title: Asset Viewer in Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_asset_viewer_in_industries_cpq_176948.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_asset_viewer_in_industries_cpq_176948.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45908e8f5a0c01983f1ec71ac4bbdfc6fc6875f59beead612b1aeae3cf3c8ad7
description: Industries CPQ has an Asset viewer in LWC from which you can view, filter, and modify assets for an account. From this viewer, you can convert assets to orders or quotes with the Cart in LWC, and you can change the assets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Asset Viewer in Industries CPQ

Industries CPQ has an Asset viewer in LWC from which you can view, filter, and modify assets for an account. From this viewer, you can convert assets to orders or quotes with the Cart in LWC, and you can change the assets.

To view the Asset viewer in LWC, click the Assets tab from an account page.

![The LWC Assets tab for an account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_asset_viewer.png)

From this Assets tab, use the **Group By** list to group assets by name, service account, quantity, recurring charge, one-time charge, or one-time total.

You can search for assets. If you enter more than one search term, the search results include only assets with all the terms. For more complex searches using specific attribute values, click the search field and then **Advanced Search**.

![The Advanced Search link in the search text field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_assets_adv_search_option.png)

In the Advanced Search dialog, you can select an attribute and a search operator. You then enter the value to use in the search. Delete any row that you're not using in the search. Or click **Add Row** to create a more complex search. Click **Apply** to update the asset list for all matching items.

![Advanced search dialog with options to search for specific attribute values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_assets_adv_search_dialog.png)

If assets have versions, the asset list shows the version of each and the start and end dates of the version.

![Assets tab that shows the version for the 2 GB 30 Day asset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_assets_version.png)

You can select one or more assets and convert them to a new or existing quote or order. The Industries CPQ Cart in LWC opens, and you can process changes to multiple assets.

![Assets tab for an account with a selected asset and Create Order menu item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_assets_create_order.png)

If you use the Assets list in the Details tab, clicking **Change to Quote** and **Change to Order** opens the Cart in Angular JS.