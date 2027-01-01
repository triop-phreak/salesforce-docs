---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c98096ee3b16e9464c1c8283db359bbf43588ad79b0eb8b03dd2766d6f61a31
title: Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_multilanguage_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_multilanguage_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f4e6441b016cd2e67911958451f6cfaa28c65f367d57a5faa799db2554b77cf
description: Make sure that your device's region and language settings are correctly configured to avoid errors while loading a specific app configuration in the Point of Sale (POS) App.
products:
  - Commerce
release: "264"
---
# Troubleshooting

Make sure that your device's region and language settings are correctly configured to avoid errors while loading a specific app configuration in the Point of Sale (POS) App.

## Cannot find active mobile config for merchant...

If you receive the preceding error message while trying to load a specific app configuration in the POS app, make sure that the device's region and language settings are correctly configured.

## Region

The device's region ‌matches the merchant's region. For example, if the merchant's region in CMS is set to Italy, make sure that the device's region is also set to Italy.

## App Config

The device's language corresponds to the language specified in the app configuration. For instance, if the app configuration is in French, make sure that the device's language is set to French.

## Known Issues and Restrictions

For offline, the deep link is not supported and only the default language that was set will work in offline mode.

If the iPad language is set to a primary language and the store associate prints the receipt in the secondary language, the receipt data, that is, Product Names and reason codes, will only be in the primary language.