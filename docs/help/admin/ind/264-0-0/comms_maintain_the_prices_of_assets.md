---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd560f5e9f604318d72cfa0e2591c23b712fbeaa717e1ad2a8e5a8d59a771aa2
title: Maintain the Prices of Assets by Disabling Repricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_maintain_the_prices_of_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_maintain_the_prices_of_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c1f946242e5d04ca803e4bf33cf45861120e2b7deeab8d3e3d2ea3ff753b014
description: In Winter '22 and later releases, you can disable the repricing of assets to maintain the existing prices of assets. When you disable repricing, the prices of assets are maintained based on the prices defined in the product catalog. This setting also ensures that the eligibility of promotions attached to the assets is not re-evaluated. This allows you to continue using expired or disqualified promotions for such assets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Maintain the Prices of Assets by Disabling Repricing

In Winter '22 and later releases, you can disable the repricing of assets to maintain the existing prices of assets. When you disable repricing, the prices of assets are maintained based on the prices defined in the product catalog. This setting also ensures that the eligibility of promotions attached to the assets is not re-evaluated. This allows you to continue using expired or disqualified promotions for such assets.

Note that when you enable this setting, if you add an asset to an order or a quote, CPQ doesn't update the price of the asset. However, if you change the configuration of the asset, say by adding or removing child options or changing field or attribute values, the asset is repriced.

To maintain the prices of assets and disable the repricing feature of CPQ, update the Default Pricing Plan in the Vlocity Product Designer.

1. From the App Launcher, find and select **Vlocity Product Console**.
2. Click the search icon next to **Pricing Plan**.
3. Search for Default Pricing Plan.
4. Edit the Default Pricing Plan.
5. Click Pricing Plan Steps.
6. Click **Initialize Pricing Context**.
7. Update the Parameters field to maintain asset prices.
    
    ```
    {"MaintainAssetPrices":"true","MaintainAssetPricesVariables":"REC_MNTH_STD_PRC,USAGE_STD_PRC,OT_STD_PRC"}
    ```
8. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note Make sure to populate the PricingLogData for assets in order to retain their prices.

CPQ maintains the prices of assets and doesn't reprice assets based on promotions.