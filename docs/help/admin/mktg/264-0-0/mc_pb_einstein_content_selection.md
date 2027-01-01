---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 481617061f1c08b4dc1252e2e40bfc5288e73a29c151f2c62436c6a446db8deb
title: Einstein Content Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_einstein_content_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9f90cd269ef13fd247d6ac34c3a988284c6f388cea37cb6bf60ec54ff3c7eaa
description: Einstein Content Selection is a no-code, open-time experimentation tool for personalized content. Because Einstein selects content at open time, it continues to evaluate for winning content while also experimenting to ensure that click-through rates are optimized.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Content Selection

Einstein Content Selection is a no-code, open-time experimentation tool for personalized content. Because Einstein selects content at open time, it continues to evaluate for winning content while also experimenting to ensure that click-through rates are optimized.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip Einstein can replace the need for segmenting sends or writing personalization into AMPscript by matching asset attributes to consumer profile information.

Before starting, here are a few key concepts to note.

- Asset catalog—Use the set of images in a catalog in your experiments.
- Asset class—To determine how the images are used, add assets to an asset class. Asset classes are frequently used to determine email template placement, such as the banner, main call to action, or the footer.
- Asset attribute—Categorize your images, personalize your content, and analyze click-through rates using attribute values. For example, an asset attribute called Loyalty\_Level has three values: Silver, Gold, and Platinum. When you pair the attribute with consumer profiles, Einstein can match the correct set of experimental images using the customer’s loyalty level.
- Selection rule—Set up business rules to align Einstein with your business goals and intentions, such as how frequently content can be reused.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip In Setup, turn on **Content Tagging for Einstein Content Selection** to let Einstein automatically tag your images. Einstein Content Tags provide another level of classification for you to identify the best content and whether you have enough content.

**Use Case Examples**

A marketer for an apparel company uploads a group of product image assets each week. Each product image asset features an item that’s on sale that week. The marketer creates an asset class called WeeklySalesAssets and assigns the product image assets to it. The marketer uses StartDate and EndDate to make sure that the latest weekly sale item is shown at open time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note To further personalize the product images that appear, the marketer can add asset attributes that identify the sport associated with the apparel. If the subscriber’s primary sport is available in their profile information, Einstein Content Selection can show product images on sale that correspond to the customer’s interests.

A national grocery store chain decides to use email marketing to distribute weekly coupons. The marketers create an asset class called CouponFeature. Each week, marketers upload image assets for the coupon products. Each image includes the CouponFeature asset class. The marketing team uses StartDate and EndDate to ensure that the assets are available for selection in emails only during the week that they’re on sale. The marketers also check Einstein Content Selection analytics to find the week’s highest performing assets. They’ve enabled Einstein Content Tagging to monitor top-performing sale types and discovered that coupons for cleaning products outperformed others. Then they compare the results with sales figures to understand the relationship between the items that customers click and the items that they buy.

**Getting Started**

Configure a few settings, and supply Einstein with content assets. Import bulk image assets using one of these methods.

- [Import an asset catalog file](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_create_and_upload_asset_catalog_file.htm&release=264.0.0&type=5 "Give Einstein the images that can be selected as content assets in your messages. Provide an asset catalog .csv file that contains a URL and metadata for each content asset image file that Einstein can select. We provide a template to guide you. You can use Einstein Content Selection in your email messages after uploading assets.") that contains metadata and image links that you use in marketing content.
- Use the [Einstein Content Selection API](https://developer.salesforce.com/docs/marketing/marketing-cloud-einstein/guide/mc-intro-einstein-content-selection-api.html).
- Import images from Content Builder or directly from your desktop.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip To keep your content fresh, use the API to import images each time a new image is added to your website or product catalog.

Begin sending by adding an Einstein Content block to an email. Einstein then optimizes asset selection for the highest click-through rate at open time. If you decide to add customer profile information, each email is further customized for the subscriber using the assets that you provide. You can also add content selection and fatigue business rules to help Einstein align with your business goals.

An Einstein Content block can overwrite your edits. To customize, you can drag an Einstein Conten block onto a temporary email, choose the asset class, and switch to code view. Copy the code, then paste it into a new content block's code view. You can then modify the new block to customize its look and feel. But be cautious: Copying and pasting HTML can lead to errors like bad links, and reusing the same HTML block can cause issues due to duplicated block IDs. The ECS block automatically assigns unique IDs, minimizing these risks. If you still choose to use a custom HTML block, carefully review your code to avoid errors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Some email client providers’ security updates can cause an email open without user engagement. So if users opt into the security updates that open email after a winning asset is selected, they could have already received an experimental asset.

As subscribers engage with your messages, Einstein analyzes click results to find out which assets spark interest in customers. Using real-time analysis, Einstein finds the assets that prompt customers to click a link in the email. As analysis proves that an asset continually contributes to increased click rates, Einstein selects that asset more frequently when customers open their email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Einstein Content Selection consumes super messages in Pro, Corporate, and Enterprise editions. Contact your account executive for more information.

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:13.679890560875513%">
          <col style="width:86.32010943912448%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48050e132">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48050e134">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d48050e132 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/video_60.png" alt="video icon"></span>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d48050e134 ">
              <p style="margin-bottom:0;">
                <a href="https://www.youtube.com/watch?v=dGTSeYh17pc" target="_blank">Einstein Content Selection</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d48050e132 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/trail_60.png" alt="trail icon"></span>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d48050e134 ">
              <ul>
                <li>
                  <a href="https://trailhead.salesforce.com/content/learn/modules/einstein-content-selection-basics" target="_blank">Einstein Content Selection Basics</a>
                </li>

                <li>
                  <a href="https://trailhead.salesforce.com/live/videos/a2r3k000001n27i/getting-started-with-einstein-content-selection-einstein-content-selection-overview" target="_blank">Video: Getting Started with Einstein Content
                    Selection - Einstein Content Selection Overview</a>
                </li>

                <li>
                  <a href="https://trailhead.salesforce.com/live/videos/a2r3k000001n27n/getting-started-with-einstein-content-selection---asset-pool-basics-and-content-performance-testing" target="_blank">Video: Getting Started with Einstein Content
                    Selection - Asset Pool Basics and Content Performance Testing</a>
                </li>

                <li>
                  <a href="https://trailhead.salesforce.com/live/videos/a2r3k000001n2FN/getting-started-with-einstein-content-selection-fallback-asset-and-fatigue-rules" target="_blank">Video: Getting Started with Einstein Content
                    Selection - Fallback Asset and Fatigue Rules</a>
                </li>

                <li>
                  <a href="https://trailhead.salesforce.com/live/videos/a2r3k000001n2H4/getting-started-with-einstein-content-selection---attribute-mapping-exclusion-rules-and-variety-rules" target="_blank">Video: Getting Started with Einstein Content
                    Selection - Attribute Mapping, Exclusion Rules, and Variety Rules</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Set Up Einstein Content Selection](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_set_up_einstein_content_selection.htm&release=264.0.0&type=5)**  
    Enable the Einstein Content Selection message block so that you can add it to your messages in Content Builder.
- **[Create and Upload an Asset Catalog File](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_create_and_upload_asset_catalog_file.htm&release=264.0.0&type=5)**  
    Give Einstein the images that can be selected as content assets in your messages. Provide an asset catalog .csv file that contains a URL and metadata for each content asset image file that Einstein can select. We provide a template to guide you. You can use Einstein Content Selection in your email messages after uploading assets.
- **[Manage Einstein Content Selection Assets](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_manage_einstein_content_selection_assets.htm&release=264.0.0&type=5)**  
    Manage the asset pool you created on the Asset Pool page after you add assets to Einstein Content Selection. You can add assets to the pool in several ways. Upload an asset catalog file, upload a file from your desktop, import the asset from Content Builder, or add the asset through an API The assets available to you are the image assets that Einstein Content Selection chooses from based on the asset class of the content block. If you’re importing profile information, the selection is based on how the image attributes align with the subscriber profile attributes.
- **[Manage Asset Classes](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_manage_asset_classes.htm&release=264.0.0&type=5)**  
    You can add, modify, archive, and restore asset classes.
- **[Sync Your Consumer Profile Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_sync_your_consumer_profile_data_extension.htm&release=264.0.0&type=5)**  
    If your organization has consumer or customer profile data that you want Einstein Content Selection to use when making selections, sync the sendable data extension that contains your customer profile data. When the data extension gets updated, sync it again so Einstein has the latest profile data. Or set up automatic daily profile syncing so you don’t have to.
- **[Set Up Content Selection Rules](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_set_up_content_selection_rules.htm&release=264.0.0&type=5)**  
    If you want Einstein Content Selection to observe rules about what content to select, set content selection rules. A content selection rule governs when some assets can and can’t be selected and included in a message.
- **[Set Fallback Assets](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_set_fallback_assets.htm&release=264.0.0&type=5)**  
    Choose an image asset that Einstein Content Selection displays when a matching asset can’t be found. Pick an image for each asset class in your asset catalog file. Even if your fallback assets are unavailable, Einstein Content Selection selects an image if possible.
- **[Change or Remove a Fallback Asset](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_edit_remove_fallback_assets.htm&release=264.0.0&type=5)**  
    If Einstein Content Selection can’t find an asset that matches your content selection rules, it displays a fallback image. You can change or remove the fallback image for each asset class.
- **[Find Out Why an Asset Was Selected](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_find_out_why_an_asset_was_selected.htm&release=264.0.0&type=5)**  
    Search by subscriber key to review the details of an asset that was selected because of its likelihood to engage a specific subscriber. Find out why Einstein Content Selection didn’t select other assets.
- **[Einstein Content Selection Performance Analytics](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_selection_performance_analytics.htm&release=264.0.0&type=5)**  
    Discover which aspects of your content images resonate with your audience. View performance over time by asset class, by asset attributes including Einstein’s tag and tone attributes, or by job. You can also get details about assets that Einstein doesn’t select.
- **[Einstein Content Selection Asset Distribution](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_selection_asset_distribution.htm&release=264.0.0&type=5)**  
    Import more assets and keep an eye on your asset inventory’s status. Find an overview of assets and their distribution. Monitor how many assets are active or expired, and how many assets expire soon.
- **[Daily Selection and Click Events Report](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_daily_events_report.htm&release=264.0.0&type=5)**  
    The daily events report is a summary of subscriber content selection and click events. Use the report in Einstein Content Selection to track subscriber views and engagement. Reports are retained for 90 days.
- **[Use Local Weather Conditions to Target Assets](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_use_weather.htm&release=264.0.0&type=5)**  
    You can target assets based on the weather forecast and conditions for a subscriber’s location. For example, you can promote sunscreen when the Ultraviolet (UV) index is high or promote raincoats when there’s a 75% chance of rain in the next five days.
- **[Einstein Content Selection and Testing Model Card](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_ecs_model_card.htm&release=264.0.0&type=5)**  
    The model in this card analyzes message content performance to optimize email engagement.