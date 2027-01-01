---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a24876492a8906841fc24436f71361b0a46db72efe31422ce8ced9294a6a494
title: Turn on Card BIN Capture for Adyen Payment Terminals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_adyen_enable_bin_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_adyen_enable_bin_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f8e5e05264d5db7d0409be87c3519bfe3bbc0e4064ba77d002930a677fc53fd
description: Capture richer payment data with extended Bank Identification Numbers (BIN) in reporting. Retain the first 6–8 (depending on the institution) digits of the card BIN in TLogs and transaction JSONs for payments done on Adyen portals. Turn on card BIN capture in your Adyen Customer Area.
products:
  - Commerce
release: "264"
---
# Turn on Card BIN Capture for Adyen Payment Terminals

Capture richer payment data with extended Bank Identification Numbers (BIN) in reporting. Retain the first 6–8 (depending on the institution) digits of the card BIN in TLogs and transaction JSONs for payments done on Adyen portals. Turn on card BIN capture in your Adyen Customer Area.

- Modern POS app build: 11.6.1 or greater
- Platform Support: iPhone & iPad
- Offline Support: Yes

Turn on card BIN capture for Terminal API or for Pay-by-link.

- To turn on for Terminal API, go to **Developers****Additional Data****Card Section**, and then select **Card BIN**.
- To turn on for Pay-by-link, go to **Developers****Webhooks**. Select the matching webhook in the Adyen payment gateway configuration in CMS. Go to **Additional Settings****Card**, and then select **Include Card BIN**.