---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f38240f20f8d6c7f62aff8d2a25c7f7908a2c0af581d1e682234e9d881e2b79e
title: Media Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_settings_media_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_media_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d494024f72101d0872d5e2cc49ab605b90db2ad18071f61ba18e8d44b67c5b15
description: The Media Library allows you to upload images and videos or reference them using a URL, enabling seamless integration into the Modern POS UI for a visually engaging user experience. This feature enhances the layout editor, making it easy to create dynamic and appealing interfaces.
products:
  - Commerce
release: "264"
---
# Media Library

The Media Library allows you to upload images and videos or reference them using a URL, enabling seamless integration into the Modern POS UI for a visually engaging user experience. This feature enhances the layout editor, making it easy to create dynamic and appealing interfaces.

![The Media Library main interface showing a gallery of image thumbnails.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_media_library.png)

#### See Also

- [_Salesforce Help:_ Insert a Video Using a URL](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_insert_video.htm&release=264.0.0&type=5 "The Point of Sale Media Library lets you seamlessly integrate externally hosted videos into your POS app layout, enhancing the user experience and providing dynamic content. This feature allows for easy updates and consistent branding across all retail touchpoints.")

## Open the Media Library

To use the Media Library in a layout editor, click **Media** in the toolbar.

## Upload Images

1. You can upload assets by dragging and dropping them onto the Media Library, or by clicking **Add Image** to the top right of the screen.
2. If using **Add Image**, you have the option to add it using local upload or by inserting an URL.
    
    When using a URL, the CMS will display the image to show the layout, but it doesn't store the image elsewhere (for example, it isn't cached). Additionally, if the URL no longer points to an image, an empty cell will be displayed.

## Select Images

1. When you select an image, the selection is indicated by a checkmark in the upper right of the thumbnail.
    
    You will have the option to either **Select Asset** or **Select Deep Link**.
2. **Select Asset** - This will allow you to set the image you've selected.
3. **Select Deep Link** - This will allow you to assign a deep link to the image. For more information on deep links, refer to [Cell Configuration in Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_cell_config.htm&release=264.0.0&type=5 "Learn about the different ways that cells can be configured in Point of Sale layouts with content and interactive behavior.").

## View Details of an Image

Clicking on the information icon by hovering over an image will bring up a pop-up that will display that image’s metadata.

Information such as uploaded by, size, and the link to the image can be found here.

## Delete Images

1. Clicking on the blue trash icon to the top right of the screen will delete the selected Images.
2. Alternatively, you can also hover over the image and click the trash icon to delete it.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important You can only delete images that aren't used in a layout or notification.

## Search for Images

You can search by entering a search term into the search field.

The search will return results by searching by filename, uploader user ID, and folder name. Therefore, naming your files with descriptive names can greatly improve your search results.

## Folders

The Media Library supports folders. Folders can help you organize your assets.

## The Special “All” Folder

All assets belong to a special folder called “All”. When you first bring up the Media Library, it will display the contents of this folder. If you move an asset to a named folder other than “All” that asset will still appear in the “All” Folder. The “All” folder can't be removed.

## Create Folders

To create a folder, click **Create New Folder** and enter a folder name.

You can't create a folder if that folder name is in use. Folders aren't case-sensitive, so you can't create the folder “Backup” if “backup” exists.

## Edit a Folder's Name and Delete a Folder

1. Clicking on a Folder’s edit button will allow you to edit the folder’s name.
2. You can save your new folder's name by clicking on the pencil icon to the right or delete it by clicking on the trash icon.
    
    All images in the folder will still appear in the renamed folder.

## Move Images to a Folder

1. Select the images.
2. Click on the blue folder icon to the top right of the screen.
3. Select the folder and click **Move**.