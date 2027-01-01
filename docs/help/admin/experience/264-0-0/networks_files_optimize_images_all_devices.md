---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32d3251c45bc727c8f275cdc01901b0633ad6a2333052e70a998e4b6f25f922b
title: Display Images Faster on All Devices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_files_optimize_images_all_devices.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_files_optimize_images_all_devices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab658fbd2cf7daed38fa872d1c43e9a48fd94a5db47f16a2930a84544025aa9c
description: When guest users visit your site, cached images are optimized to best suit the user’s phone, tablet, or desktop computer. Image optimization makes your site’s pages load faster, which creates a better browsing experience for your visitors.
products:
  - Experiences
release: "264"
---
# Display Images Faster on All Devices

When guest users visit your site, cached images are optimized to best suit the user’s phone, tablet, or desktop computer. Image optimization makes your site’s pages load faster, which creates a better browsing experience for your visitors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

Optimization reduces an image’s byte size while keeping the perceived image quality as close to the original image as possible. The optimization feature determines the best width and image format to use based on the user’s device, browser, and operating system.

This feature is available for sites that use the Salesforce CDN. Our CDN is enabled by default for sites that use enhanced domains. You can also configure custom domains to use the Salesforce CDN option. If you have an existing custom domain on a shared certificate, we recommend that you switch it to a single certificate. There's no downtime when you switch from a shared to a single certificate. On the Domain Edit page, select the option **Single certificate for content delivery network (CDN)**.

The image optimization feature supports JPEG, PNG for images with transparency, GIF, and web image formats. It doesn’t support Photoshop (PSD), RAW, or SVG formats.

Use these recommendations when you upload images.

- Use images with a width of 2,000–4,000 pixels.
- Keep the image’s file size between 200 KB and 2 MB.
- Use the sRGB color profile.
- Keep the total pixel count of animated GIFs under 100 million pixels for sites hosted on Experience Delivery. The total pixel count is the sum of all frames (width × height × number of frames).

To disable this preference, in Experience Workspaces, under **Administration** | **Preferences**, deselect **Optimize cached images for guest users on all devices**.