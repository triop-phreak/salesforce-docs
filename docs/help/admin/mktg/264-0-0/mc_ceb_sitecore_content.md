---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ef1d31dc27f3a31fdd5053553465ce3d6ed9f30a4674653c0feda73e6b79e27
title: Sitecore Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_sitecore_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_sitecore_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6669fe2b2422c87aa3f74b8afc80b803ff99e6f8d9197f7ad66fbcc9184845f3
description: Sitecore content is available via Sitecore Connect for Marketing Cloud Engagement, which enables a real-time sync of images created and updated in Sitecore to Content Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Sitecore Content

Sitecore content is available via Sitecore Connect for Marketing Cloud Engagement, which enables a real-time sync of images created and updated in Sitecore to Content Builder.

## Prerequisites

- Marketing Cloud Engagement with Content Builder
- Media library write privileges in Sitecore

The Sitecore Connect for Marketing Cloud Engagement enables a real-time sync of images created and updated in Sitecore to Content Builder. Sitecore images are uploaded and maintained in Sitecore, and the connector syncs the images to a top-level Sitecore folder in Content Builder. Sitecore images in Content Builder are read-only and can be used across all Marketing Cloud Engagement channels.

- You can use Sitecore images in content blocks, templates, and emails.
- Sitecore content can be shared with and used by other business units.
- Sitecore images are searchable in the Content Builder library.
- The Sitecore content in Marketing Cloud Engagement is updated when either a ready only image is updated or new images are pushed via the sitecore connector.
- Images updated in Sitecore overwrite the images in Content Builder.
- Only users with the Third-Party Content Administrator Access permission can delete Sitecore images in Marketing Cloud Engagement.

## Setup and Administrative User Requirements

Only an administrative user with these privileges can configure the connector for a Sitecore account:

- Module installation privileges in Sitecore
- Configuration file write access

For setup instructions, see [Sitecore Connect for Salesforce Marketing Cloud Engagement](https://developers.sitecore.com/Downloads/Sitecore_Connect_software_for_Salesforce_Marketing_Cloud/1x/Sitecore_Connect_software_for_Salesforce_Marketing_Cloud_10).

- **[Sitecore Content Hub Connect Custom Block](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_sitecore_content_hub_connect.htm&release=264.0.0&type=5)**  
    Sitecore Connect allows you to build Content Builder messages with images stored in Sitecore Content Hub (StyleLabs). The connector installs the Sitecore Content Hub Connect custom content block, which you drag in a message and select your Sitecore images.