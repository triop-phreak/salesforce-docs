---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ec86586f716220f603ad5cfe859b5f0fb01bf4355f1567f129f246b225092a6
title: Create and Upload an Asset Catalog File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_create_and_upload_asset_catalog_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_create_and_upload_asset_catalog_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64b074a5b48c8c2bd71b257764cbfaade134195432954fb0f6b3eb6c89018a22
description: Give Einstein the images that can be selected as content assets in your messages. Provide an asset catalog .csv file that contains a URL and metadata for each content asset image file that Einstein can select. We provide a template to guide you. You can use Einstein Content Selection in your email messages after uploading assets.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create and Upload an Asset Catalog File

Give Einstein the images that can be selected as content assets in your messages. Provide an asset catalog .csv file that contains a URL and metadata for each content asset image file that Einstein can select. We provide a template to guide you. You can use Einstein Content Selection in your email messages after uploading assets.

Download an [asset catalog file template](https://help.salesforce.com/s/articleView?id=000390808&type=1&language=en_US). Create an asset catalog file that consists of the required fields in this template and more fields that could help you differentiate assets.

The asset catalog file must include these columns.

AssetName

A unique identifier for the asset. Must be a text string.

AssetClass

A group or set of assets that can be selected and displayed interchangeably in a message content block. Asset classes are used to group related images that are commonly used in marketing messages. See the examples on this page. You define each asset class by naming it. Create as many or as few asset classes as you need.

ImageURL

An internet-accessible URL where a content asset image is stored.

LinkURL

The URL that you want customers to go to when they click the content asset image in your message.

Available

A “Y” (yes) value tells Einstein that the content asset image is available for selection. An “N” (no) value means that the content is unavailable for selection. Y and N are the only valid values for this field.

StartDate

The date after which the asset is eligible to be selected in YYYY-MM-DD format. This value is interpreted to be in GMT. If you don’t specify a start date, the start date is set to the current day, and the asset is eligible for selection immediately.

EndDate

The date after which the asset is no longer eligible to be selected in YYY-MM-DD format. This value is interpreted to be in GMT. If you don’t specify an end date, the asset is eligible for selection indefinitely.

Fallback

A “Y” (yes) value tells Einstein to use this asset as a fallback image when Einstein can’t select an image in a given asset class. An “N” (no) value tells Einstein not to use this image as a fallback image. Y and N are the only valid values for this field.

You can add fields to describe your asset image to help the algorithm perform better when selecting a personalized asset. Examples include ProductCategory, Language, Country, or Affinity. Adding these fields creates asset attributes for the image. To use multiple values in an attribute in a bulk asset upload, use a tilde separator in your .csv file. For instance, for the Affinity attribute, Hiking~Camping indicates that the image asset applies to both.

Use asset classes to categorize marketing asset images according to how the images are used in your messages. For example, placement in an email template can be in the banner, the main call to action, the secondary call to action, or the footer.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip Choose attributes that aid Einstein in selecting assets for your customers specifically. For instance, if your customers are patients in a large public health system, using an extra field, such as PreferredLocation, helps Einstein select image assets that pertain only to the hospital or clinic that each subscriber chooses during enrollment.

1. If you’ve never before uploaded an asset catalog file, click **Upload File**. If you’ve already uploaded an asset catalog file, continue to step 2.
2. If you’re importing assets to add to your asset pool, or to update assets already in the asset pool, click **New Asset**.
3. Click **Import Assets**.
4. Select your asset catalog file.
    
    When the asset file upload is complete, a confirmation message appears and more settings are available. You can start using Einstein Content Selection in content blocks when your asset catalog file upload is complete.

![Asset Classes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Asset Classes

Use asset classes to categorize marketing asset images according to how the images are used in your messages.

A marketer for a college builds promotional emails for the admissions department. In each email, the institution highlights its upcoming recruiting events. At any time, there are four or five upcoming events. So the marketer creates an asset class called Events for assets that contain information about the college’s upcoming recruiting activities.

A marketer for an apparel company uploads a group of product image assets each week. Each product image asset features an item that’s on sale that week. The marketer creates an asset class called WeeklySalesAssets and assigns the product image assets to it. The marketer uses StartDate and EndDate to make sure that the latest weekly sale item is shown at open time.

A national grocery store chain decides to use email marketing to distribute weekly coupons. The marketers create an asset class called CouponFeature. Each week, marketers upload image assets for the coupon products. Each image includes the CouponFeature asset class. The marketing team uses StartDate and EndDate to ensure the assets are only available for selection in emails during the week they’re on sale. The marketers also check Einstein Content Selection analytics to find the week’s highest performing assets. They’ve enabled Einstein Content Tagging, so the marketers also look for top performing sale types and discover that coupons for cleaning products outperform others. Then they compare the results with sales figures to understand the relationship between items customers click and items they buy.

Marketers can use additional fields in a variety of ways.

- To use Einstein Content Selection’s performance analytics for click-through rates by product, a marketer can create an asset attribute field in the asset catalog called ProductCategory. The field indicates the primary product type the asset image shows.
- To reduce segmentation requirements by language, an additional field called Language could specify the language that text in the asset appears in.
- To target the most relevant content without managing multiple audiences and sends, a marketer can create an additional field for the asset location and name it Country or Locale.
- To show content based on a user’s local weather forecast.