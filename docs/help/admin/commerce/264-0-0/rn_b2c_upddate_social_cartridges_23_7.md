---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddfabfa53012666d11e8a07f9a4ee51d671f6bce3513742fdbf2b20b2901f436
title: Update Social Selling Cartridges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_upddate_social_cartridges_23_7.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_upddate_social_cartridges_23_7.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c166bb330bc45fb8a58338703c141f81ce44dae1c4a8f142f49313e5c9a7bd1
description: Extend your social selling business functionality with the following updates. The updates cover common updates across all channels as well as channel specific functionality.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Update Social Selling Cartridges

Extend your social selling business functionality with the following updates. The updates cover common updates across all channels as well as channel specific functionality.

## Common across all social cartridges

- A new job step that copies inventory files to channel specific folders. With this change the OCI export runs one time, and is reused across multiple channels (PR 157, 169).
- A new job step to clean up existing order feeds (PR 145).
- Updated social feed configuration template. This update removes legacy library dependencies (PR 149).

## Google

- The catalog export now has a locale-specific currency for the list price, sale price, or promotional price. The catalog feed exports one file per locale (PR 140).

## TikTok

- The server-side activities to TikTok now include the IP address from the request (PR 156).
- A new job step for the delta catalog feed. This change removes the delta option from the full feed, so the full feed and delta feed are two separate job steps (PR 147).
- The URL for createExternalOrder custom controller is constructed and sent to TikTok, to make sure the URL is correct based on the hostname alias configurations (PR 125).
- The custom attribute `externalOrderStatus` is renamed to `externalChannelOrderStatus`. This change avoids name conflicts with existing attributes in SFCC & OMS (PR 118).
- `CreateExternalOrder` custom controller now has a `channelType` system attribute instead of a custom attribute. This change allows for the tracking of revenue for TikTok on Reports and Dashboards (PR 92).

How: Based on your business needs, you can pull one or more of these updates from To download and install the cartridge, use [https://github.com/SalesforceCommerceCloud/social\_channel\_integrations](https://github.com/SalesforceCommerceCloud/social_channel_integrations) GitHub.