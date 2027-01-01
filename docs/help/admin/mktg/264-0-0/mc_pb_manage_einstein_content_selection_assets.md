---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fea8b11c1ce3d6ce82660f7622f0f2f2d908bf38b69e4210c87eb8b81d2ba8f
title: Manage Einstein Content Selection Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_manage_einstein_content_selection_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_manage_einstein_content_selection_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03654339b09797735cf213f8097bb23203b50a29260b98c195cde4bfe972ddac
description: Manage the asset pool you created on the Asset Pool page after you add assets to Einstein Content Selection. You can add assets to the pool in several ways. Upload an asset catalog file, upload a file from your desktop, import the asset from Content Builder, or add the asset through an API The assets available to you are the image assets that Einstein Content Selection chooses from based on the asset class of the content block. If you’re importing profile information, the selection is based on how the image attributes align with the subscriber profile attributes.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Manage Einstein Content Selection Assets

Manage the asset pool you created on the Asset Pool page after you add assets to Einstein Content Selection. You can add assets to the pool in several ways. Upload an asset catalog file, upload a file from your desktop, import the asset from Content Builder, or add the asset through an API The assets available to you are the image assets that Einstein Content Selection chooses from based on the asset class of the content block. If you’re importing profile information, the selection is based on how the image attributes align with the subscriber profile attributes.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip To make batch changes to your assets, export them in a .csv file, modify the assets, and then import the file. You don’t have to include all asset attributes with each update. Include only the values that you’re changing.

Enable an asset to make it available so Einstein Content Selection can select it for a message. Disable an asset when you don’t want Einstein Content Selection to select it.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip To control availability you can also use start and end dates.

1. To access the asset pool in Einstein Content Selection Settings, click **View All Assets**.
2. To create a single asset, import multiple assets, or view file import status, click **New Asset**.
    1. To create a single asset, click **New Asset** again.
    2. To upload [an asset catalog .csv file](https://ecs-asset-images-nova.s3.amazonaws.com/ECS_Asset_File_Template.csv), click **Import Assets**.
    3. To check the file import progress and success or failure status, click **View File Imports**.
    4. To export your assets into a .csv file, click **Export Assets**.
3. To change an asset’s metadata, click **Edit**.
4. To view an asset, click its thumbnail image.

- **[Add an Asset](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_add_an_asset.htm&release=264.0.0&type=5)**  
    Upload an asset catalog file or use the Einstein Content Selection API to quickly add multiple assets at once. You can also add a single asset. For improved reliability, image size is limited to 2 MB when using the CSV catalog import option or the API. Images added through in the application are still limited to 1 MB.
- **[Add an Asset Attribute](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_add_an_asset_attribute.htm&release=264.0.0&type=5)**  
    Help Einstein make the best, most context-rich selections by adding attributes to your assets. An attribute is metadata about an asset that helps Einstein categorize it, making selections smarter when paired with subscriber profile information.
- **[Edit Asset Attributes](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_edit_an_asset_attribute.htm&release=264.0.0&type=5)**  
    Update asset attributes so that Einstein’s selection incorporates current, relevant metadata. You can add, edit, or delete attribute values.
- **[Archive an Asset](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_archive_an_asset.htm&release=264.0.0&type=5)**  
    When an image asset isn’t available for use, archive it.