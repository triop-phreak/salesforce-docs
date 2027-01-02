---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69a8d5c5c3ddf316e1c4b87a5a1345340b8254d3d6c6d6395e00df0656a6865b
title: Content Zones
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/web-integration/content-zones.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/content-zones.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43f4a7e3df8a81c968b1cd053f637c41c253011f2fdb8b2af1245cf5b68671f3
products:
  - Salesforce Personalization
---
# Content Zones

Content zones are areas throughout a website that you can define to render Personalization campaigns. The web and server-side campaign templates that you create using the Personalization UI reference these content zones within campaigns. You can define content zones globally in the `globalConfig` or for a specific page type in the `pageType` configuration.

## Content Zone Fields

This table summarizes the fields that a content zones accepts.

| Field Name | Expected Value Type | Required | Description                                                                              |
| ---------- | ------------------- | -------- | ---------------------------------------------------------------------------------------- |
| `name`     | String              | **Yes**  | The name of the content zones. Example: `global_popup`, `product_detail_recommendations` |
| `selector` | String              | No       | The CSS selector for the content zones target.                                           |

**note:** All content zones require a `name`, while `selector` is optional. You can still use a content zone without a selector in templates that target the glass pane, such as a popup.

## Common Content Zones

Depending on the type of website, we recommend defining certain Content Zones over others to use specific global templates.

This table outlines content zones that help you use specific global templates without additional content zone configuration if mapped via the sitemap.

| Content Zone                    | Global Template                                                             | Description                                                     |
| ------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `home_hero`                     | Banner with Call-to-Action                                                  | Content zone for a hero banner on the home page                 |
| `home_recs`                     | Einstein Content Recommendations                                            | Content zone for recommendations on home page                   |
| `product_detail_recs_row_1`     | Einstein Product Recommendations                                            | Content zone for recommendations on a `product_detail` page     |
| `product_detail_recs_row_2`     | Einstein Product Recommendations                                            | Content zone for recommendations on a `product_detail` page     |
| `category_recs`                 | Einstein Product Recommendations                                            | Content zone for recommendations on a category page             |
| `cart_recs_row_1`               | Einstein Product Recommendations                                            | Content zone for recommendations on the cart page               |
| `cart_recs_row_2`               | Einstein Product Recommendations                                            | Content zone for recommendations on the cart page               |
| `search_recs`                   | Einstein Content Recommendations, Einstein Product Recommendations          | Content zone for recommendations on the search page             |
| `order_confirmation_recs_row_1` | Einstein Product Recommendations                                            | Content zone for recommendations on the order confirmation page |
| `order_confirmation_recs_row_2` | Einstein Product Recommendations                                            | Content zone for recommendations on the order confirmation page |
| `error_page_recs`               | Einstein Product Recommendations                                            | Content zone for recommendations on an error page               |
| `add_to_cart_modal_recs`        | Einstein Product Recommendations                                            | Content zone for recommendations on an Add to Cart Modal        |
| `global_popup`                  | Exit Intent Popup with Email Capture, Exit Intent Popup                     | Content zone for a global popup                                 |
| `global_infobar_top_of_page`    | Infobar With Call-To-Action, Infobar With User Attribute and Call-To-Action | Content zone for an info bar at the beginning of the page       |
| `global_infobar_bottom_of_page` | Infobar With Call-To-Action, Infobar With User Attribute and Call-To-Action | Content zone for an info bar at the end of the page             |
| `global_slide_in`               | Slide-In with Call-To-Action                                                | Content zone for slide-in messages with call-to-action          |

## See Also

For code samples and example content zone implementations, see:

- [Get Started with Site Mapping](https://developer.salesforce.com/docs/marketing/personalization/guide/sitemapping-getting-started.md)
- [Server-Side Campaigns and Content Zones](https://developer.salesforce.com/docs/marketing/personalization/campaign-development/server-side-campaigns-templates/server-side-campaigns-content-zones.md)
- [Modify Global Templates](https://developer.salesforce.com/docs/marketing/personalization/campaign-development/templates/modifying-global-templates.md)
- [Example Sitemaps](https://developer.salesforce.com/docs/marketing/personalization/guide/example-sitemaps.md)
