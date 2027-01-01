---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffe6f452294345b7f11d1cf536735feb85aa1fa8b09d2f90d93a73a5401f0e43
title: Guidelines for Images, Screenshots, Badge Art, and Trail Icons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_best_practices_badge_trail_art.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_best_practices_badge_trail_art.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4f772cf720d41ab45b42c26f295da490431ff248d51ed041937c3fd98f23ed7
description: Part of the fun of creating an enablement site is bringing your content to life with images, including illustrations and screenshots, and designing your own badge and trail icons.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Guidelines for Images, Screenshots, Badge Art, and Trail Icons

Part of the fun of creating an enablement site is bringing your content to life with images, including illustrations and screenshots, and designing your own badge and trail icons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12296e61">User Roles</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Roles" class="slds-cell-wrap" style="vertical-align:top;" headers="d12296e61 ">This topic supports these enablement site
            roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12296e61 ">Content Creators</td>

        </tr>
      </tbody>
    </table>

## Images and Screenshots in Body Text

For images that you add in the text of a unit, follow these guidelines.

- Use a PNG or JPG that’s no larger than 10 MB.
- Use an editor to resize images to a maximum width of 900 px at 200 DPI.

This size ensures that images don’t exceed the width of other body content when the enablement site is viewed in a browser window. An enablement site uses responsive design to automatically resize images for browser windows that are less than 900 px wide.

For screenshots or images with plentiful text and other details, consider these additional guidelines.

- Prepare the screenshot area so that you compress elements and capture the most important information within a window width of 900 px or less.
- Consider installing a browser extension that lets you easily resize the window to a specific width.
- As you resize the window, avoid cropping or hiding important information, including text that you want to capture.
- Avoid capturing screenshots at the full width of your screen. For example, if you capture a screenshot that’s 1,920 px wide and resize it to 900 px, the text in the screenshot can become illegible.
- Minimize unused space on the screen so that the resulting image is tidy, lean, and purposeful.
- If you want to capture important information in an area of the screen that’s wider than 900 px, consider capturing multiple smaller images that you can insert in a series in your unit.

## Module Badges and Trail Icons

Use a PNG image no larger than 10 MB with a design that works well at a small size. We recommend that you work with a graphic designer to create the icons. Use minimalist, uncluttered artwork that symbolically represents the content.

Module badges are round, and trail icons are square. The standard size for badge and trail icons is 200 px × 200 px. Ideally, badge and trail art matches the same 1:1 (square) aspect ratio.

 
| Source Image | Trailmaker Adjustment |
| --- | --- |
| Larger than the standard size, with a 1:1 (square) aspect ratio | Shrinks it to fit the space |
| Wider than the standard width and rectangular | Adjusts it to fit the standard width, keeping the rectangular aspect ratio |
| Taller than the standard height and rectangular | Cuts off the top and bottom portions of the image, keeping the rectangular aspect ratio |
| Smaller than the standard size | Doesn’t adjust the image size |

## Module and Trail Banner Colors

Trailmaker analyzes the badge art, determines the dominant color, and applies that color to the module banner.

You define the trail color when you create the trail. To contrast the trail icon with the trail banner, Trailmaker slightly darkens the header color.

This contrast can make the header appear darker than you expect. Use preview mode to see how the trail header looks, and edit the trail to adjust the color, if necessary.

## URL Guidelines

You can upload an image file or enter a URL to an image file on a content delivery network.

If you reference a URL, follow these guidelines:

- Specify only publicly accessible URLs. You can't reference a URL from a restricted or private IP address.
- Enter the full, direct URL for the image. Don't use a short URL or any URL that redirects to another path.

#### See Also

- [Create a Module in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_create_module_in_tm_content.htm&release=264.0.0&type=5 "A module can stand alone or be a part of a trail. When you’re ready to create a module and its units, move the final draft of your content from a word processor into Trailmaker Content.")
- [Create a Trail in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_create_trail_in_tm_content.htm&release=264.0.0&type=5 "You can create a trail and add modules from the Trailmaker Content workspace.")