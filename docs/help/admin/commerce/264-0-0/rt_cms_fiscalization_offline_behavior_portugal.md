---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b186c166a80172fc15714e17798d1c893ff20386b355b1b31956f321cee971af
title: Offline Behavior - Portugal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_offline_behavior_portugal.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_offline_behavior_portugal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41afa0a41b0207cd5ce1dd4d8bc0640e99a2c2998906fd2a3aef55e69a1a111e
description: Due to Portuguese regulations, printing receipts in offline mode is unavailable. Transactions are fiscalized when the system is online. Store associates enter the paper receipt number from the preprinted receipt given to the customer into the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Offline Behavior - Portugal

Due to Portuguese regulations, printing receipts in offline mode is unavailable. Transactions are fiscalized when the system is online. Store associates enter the paper receipt number from the preprinted receipt given to the customer into the Point of Sale (POS) app.

Printing receipts in offline mode isn't allowed in Portugal, as transactions are only fiscalized when the system is online and synchronized. After synchronization, receipts can be printed from the Order History. To comply with this requirement, the store must issue paper receipts that are preprinted with receipt information.

In offline mode, store associates must enter the paper receipt number given to the customer on the app. This manual receipt number, derived from the handwritten preprinted receipt book, will be recorded in the Order tLog and the SAFT file under the label 'manualReceiptId.' This receipt will include a reference to the paper receipt provided to the customer.

Customers can request this receipt after the system is back online. However, during offline mode, the store will issue one of the handwritten preprinted receipts with a receipt number on it. ATCUD will display as zero in the staging environment but will show an actual alphanumeric code in the production environment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Manual receipts are preprinted with the receipt ID, and item details and totals are handwritten. For a detailed comparison of offline and online capabilities, refer to this [link](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_online_and_offline_capabilities.htm&release=264.0.0&type=5 "Quickly learn which fiscalization methods countries support in online and offline mode. Use this when configuring fiscalization in Point of Sale.").