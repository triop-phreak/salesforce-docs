---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 384aa438cf8e570c075c7c2e15e5bc9cc458d1cf104f73639b8cca86f3d6e76b
title: Localize the Display Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/localize_display_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.localize_display_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92bb28c619d20bab17e16ce5dbca05a9ef0baf659c23873ec58361392d071d26
description: To improve accessibility within the Consumer Goods Cloud offline mobile app and the desktop app, update the language settings and change the language in the display card. Localize the mobile app and the desktop app in your preferred language. You can also localize the date and number format, translate data such as activity details, and manage the picklist values in your preferred language. Here, we’re changing the language to German.
products:
  - Consumer Goods
release: "264"
---
# Localize the Display Card

To improve accessibility within the Consumer Goods Cloud offline mobile app and the desktop app, update the language settings and change the language in the display card. Localize the mobile app and the desktop app in your preferred language. You can also localize the date and number format, translate data such as activity details, and manage the picklist values in your preferred language. Here, we’re changing the language to German.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

## Prerequisites

Ensure that German is enabled for the sales org 0001.

![Localize Display Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/Localize_image1.png)

- **[Localize Display Card Labels](https://help.salesforce.com/s/articleView?id=ind.localize_display_cards1.htm&release=264.0.0&type=5)**  
    To update language for the mobile app labels to German, change the language setting in the Consumer Goods Cloud offline mobile app and add the DE locale file in the VS code modeler.
- **[Localize Display Card Data](https://help.salesforce.com/s/articleView?id=ind.localize_display_cards_data.htm&release=264.0.0&type=5)**  
    After you update the mobile app labels, translate data such as activity details to German..
- **[Translate Picklist Values](https://help.salesforce.com/s/articleView?id=ind.translate_picklist_values.htm&release=264.0.0&type=5)**  
    Manage the translation of picklist values by using the picklist repository to make sure that all languages are covered. The CSV files contain picklist translations and can be used to import the languages that are defined in the sales organization setup.