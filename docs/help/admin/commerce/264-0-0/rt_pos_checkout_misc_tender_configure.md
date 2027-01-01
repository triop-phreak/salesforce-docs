---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 219e93a6743e2c4f726cf1fa818a0f15a965b563b4f5c1ca636dd9f6e71b6cd3
title: Configure Miscellaneous Tender in POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_misc_tender_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_misc_tender_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01434990d71d92d85c8ca61457b6ec0ef898e39e169928691b32e6e78bc30c2c
description: Point of Sale supports miscellaneous tender as a payment option in the POS app. This allows for more options if the more common or standard payment methods (like card, cash, check, finance, or PayPal) don't work for a merchant's specific payment types. Configure your store and register settings in CMS to support Miscellaneous Tenders.
products:
  - Commerce
release: "264"
---
# Configure Miscellaneous Tender in POS App

Point of Sale supports miscellaneous tender as a payment option in the POS app. This allows for more options if the more common or standard payment methods (like card, cash, check, finance, or PayPal) don't work for a merchant's specific payment types. Configure your store and register settings in CMS to support Miscellaneous Tenders.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note As of September 2023, the Add Miscellaneous Tender form isn't customizable beyond the radio buttons. This means the labels for "Account Number" and "Authorization Code" can't be changed. These fields can still be used to capture additional data.

When you choose the Miscellaneous Tender type in the cart as the payment tender, a popup with the value entered in the Store Settings shows up. Users can choose (radio button) from the comma-separated values. Additionally, two extra attributes can be captured for miscellaneous tender.

- Miscellaneous tender details are captured in the [TLogs](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_export_tlog.htm&language=en_US).
- Miscellaneous tender is reported on and categorized as its own payment type in the [POS Reconciliation](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_reconciliation_report.htm&release=264.0.0&type=5 "View key fields from from any of the past seven days in the reconciliation report and print it on a receipt printer.") and CMS [Electronic Journal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_electronic_journal_overview.htm&release=264.0.0&type=5 "Customize filters for transaction research and record store transactions in Retail Cloud.") reports.

1. Configure store settings in CMS.
    1. In CMS, go to **Store Management** | **Store Settings** | **Payment**.
    2. Expand **Advanced**.
    3. Under Miscellaneous Tenders, enter the miscellaneous tenders to show in the POS app as a comma-separated list with no spaces. For example, `Humm90,Latitude,Online,Qantas`.
2. Configure register settings in CMS.
    1. In CMS, go to **Store Management** | **Registers**.
    2. Select a store.
    3. Edit a register by clicking on the pencil icon.
    4. Under Supported Tenders, add “Miscellaneous”.
3. Configure Cart Options Deep Link
    1. In CMS, go to **Cart Options** or **Advanced Cart Options** layout.
    2. Using the deep link picker, add the “Set Miscellaneous Tender” deep link.