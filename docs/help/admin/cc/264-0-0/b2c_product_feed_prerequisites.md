---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0267a2af262a789b911160662b0283dc37f84bf978e9166773f3562307bf9ce3
title: Prerequisites for Product Feed Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_feed_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ace65ae7c5f9e905599b5a2c5259da0c63285f668253e35c60cb4ba0ff594b0
description: Before configuring a product feed integration, ensure your B2C Commerce site meets the requirements. The channel partner supplies the SFTP credentials that you enter in Business Manager to connect.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Prerequisites for Product Feed Integration

Before configuring a product feed integration, ensure your B2C Commerce site meets the requirements. The channel partner supplies the SFTP credentials that you enter in Business Manager to connect.

## Site Requirements

Verify that your B2C Commerce site meets all of these requirements before using a product feed integration:

- **Locale**: The site must be configured for US English. How the system verifies this depends on the locales your site has configured:
    - If your site has only the `Default` locale configured, the feed generates without further locale setup. Because the `Default` locale has no fixed language, the site admin is responsible for ensuring that its content is US English. The integration is intended for US sites only.
    - If your site has more than one locale configured, `en_US` must be one of them. The `en_US` locale doesn't need to be the site default, but it must be in the site's list of configured locales. If `en_US` isn't the site default, turn on the **Multi-Locale** option in the Einstein configuration.
- **Currency**: The site has `USD` configured as its default currency.

## Supported Storefronts

The product feed integration supports the following storefront architectures:

- SFRA (Storefront Reference Architecture)
- SiteGenesis
- PWA Kit
- Storefront Next
- Headless storefronts

## SFTP Credentials

The channel partner supplies your SFTP credentials, which you enter in Business Manager to connect. See [Connect to the Channel Partner](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_connect.htm&release=264.0.0&type=5 "Configure the SFTP connection between B2C Commerce and your channel partner (OpenAI or Google) to allow product feed uploads.").

- **OpenAI**: OpenAI provides your SFTP credentials when it onboards your merchant account.
- **Google**: In Google Merchant Center, select **Settings** | **Data sources**, and then select the **SFTP and Google Cloud Storage** tab. In the **SFTP details** section, copy the username. The password is hidden. To create a new password, select **Reset password**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note SFTP credentials can be entered only on production instances, and the daily feed sync runs only on production. You can configure General Settings (other than SFTP), field mappings, product filter rules, and the feed preview on any non-production instance: development, staging, or sandbox.

After you enter your SFTP credentials and turn on the daily feed sync, B2C Commerce automatically uploads the feed to the channel partner after generation. For the OpenAI feed, see [Turn On the Product Feed for OpenAI](https://help.salesforce.com/s/articleView?id=cc.b2c_openai_feed_enable.htm&release=264.0.0&type=5 "Turn on the daily sync to start generating and uploading your B2C Commerce product feed to OpenAI. Before you turn on the daily sync, rigorously review the default field mappings and make any overrides."). For the Google feed, see [Turn On the Product Feed for Google](https://help.salesforce.com/s/articleView?id=cc.b2c_google_feed_enable.htm&release=264.0.0&type=5 "Turn on the daily sync to start generating and uploading your B2C Commerce product feed to Google. Before you turn on the daily sync, rigorously review the default field mappings and make any overrides.").